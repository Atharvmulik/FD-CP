from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import update, delete, and_
from datetime import datetime, timedelta, date
from apscheduler.schedulers.asyncio import AsyncIOScheduler
from .database import get_db, async_session
from .models import Task, User
from .schemas import TaskCreate, TaskResponse
from .email_utils import send_email

router = APIRouter(
    prefix="/tasks",
    tags=["Task Keeper"]
)

# ============================
# CREATE TASK
# ============================

@router.post("/", response_model=TaskResponse)
async def create_task(task: TaskCreate, db: AsyncSession = Depends(get_db)):
    new_task = Task(
        user_id=task.user_id,
        text=task.text,
        priority=task.priority,
        category=task.category,
        due_date=task.due_date,
        completed=False,
        overdue_notified=False
    )

    db.add(new_task)
    await db.commit()
    await db.refresh(new_task)
    return new_task


# ============================
# GET USER TASKS
# ============================

@router.get("/", response_model=list[TaskResponse])
async def get_tasks(user_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Task).where(Task.user_id == user_id))
    tasks = result.scalars().all()
    return tasks


# ============================
# TOGGLE COMPLETE
# ============================

@router.put("/{task_id}/toggle")
async def toggle_task(task_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Task).where(Task.id == task_id))
    task = result.scalar_one_or_none()

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    task.completed = not task.completed
    await db.commit()
    await db.refresh(task)
    return {"message": "Task updated", "completed": task.completed}


# ============================
# DELETE TASK
# ============================

@router.delete("/{task_id}")
async def delete_task(task_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Task).where(Task.id == task_id))
    task = result.scalar_one_or_none()

    if not task:
        raise HTTPException(status_code=404, detail="Task not found")

    await db.delete(task)
    await db.commit()
    return {"message": "Task deleted"}


# ============================
# GET UPCOMING TASKS
# ============================

@router.get("/upcoming/{days_ahead}")
async def get_upcoming_tasks(user_id: int, days_ahead: int, db: AsyncSession = Depends(get_db)):
    today = datetime.now()
    target_date = today + timedelta(days=days_ahead)
    
    result = await db.execute(
        select(Task).where(
            Task.user_id == user_id,
            Task.due_date >= today,
            Task.due_date <= target_date,
            Task.completed == False
        ).order_by(Task.due_date)
    )
    tasks = result.scalars().all()
    return tasks

@router.get("/today")
async def get_today_tasks(user_id: int, db: AsyncSession = Depends(get_db)):
    today_start = datetime.now().replace(hour=0, minute=0, second=0, microsecond=0)
    today_end = today_start + timedelta(days=1)
    
    result = await db.execute(
        select(Task).where(
            Task.user_id == user_id,
            Task.due_date >= today_start,
            Task.due_date < today_end,
            Task.completed == False
        ).order_by(Task.priority)
    )
    tasks = result.scalars().all()
    return tasks

# ============================
# BACKGROUND SCHEDULER
# ============================

async def send_reminders():
    """Background task to send email reminders"""
    async with async_session() as db:
        now = datetime.now()
        
        # 1. Check for tasks due in exactly 1 hour (1 hr reminder)
        one_hour_later = now + timedelta(hours=1)
        # Margin of 5 minutes for the scheduler
        result = await db.execute(
            select(Task, User).join(User, Task.user_id == User.id).where(
                Task.due_date >= one_hour_later - timedelta(minutes=2),
                Task.due_date <= one_hour_later + timedelta(minutes=2),
                Task.completed == False
            )
        )
        tasks_to_remind = result.all()
        for task, user in tasks_to_remind:
            send_email(
                to_email=user.email,
                subject=f"Urgent: Task Deadline in 1 Hour!",
                body=f"Hi {user.name},\n\nYour task '{task.text}' is due at {task.due_date.strftime('%H:%M')}. Please complete it soon!\n\nBest,\nAI Guide Team"
            )

        # 2. Daily reminder (run once a day)
        # In a real app, you'd track when the last daily reminder was sent.
        # Here we just check if it's 9:00 AM
        if now.hour == 9 and now.minute < 5:
            result = await db.execute(
                select(User)
            )
            users = result.scalars().all()
            for user in users:
                # Get pending tasks for this user
                task_result = await db.execute(
                    select(Task).where(Task.user_id == user.id, Task.completed == False)
                )
                pending_tasks = task_result.scalars().all()
                if pending_tasks:
                    task_list = "\n".join([f"- {t.text} (Due: {t.due_date})" for t in pending_tasks])
                    send_email(
                        to_email=user.email,
                        subject="Daily Task Reminder",
                        body=f"Hi {user.name},\n\nYou have {len(pending_tasks)} pending tasks for today:\n\n{task_list}\n\nDon't forget to complete them!\n\nBest,\nAI Guide Team"
                    )

# Initialize and start the scheduler
scheduler = AsyncIOScheduler()
scheduler.add_job(send_reminders, 'interval', minutes=5) # Check every 5 minutes
scheduler.start()