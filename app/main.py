from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
from .database import Base, engine
from .routes import auth, dashboard, scenario
import os

Base.metadata.create_all(bind=engine)

app = FastAPI(title="FlowSight API", version="0.1")

app.include_router(auth.router)
app.include_router(dashboard.router)
app.include_router(scenario.router)

# Serve static frontend files
static_dir = os.path.join(os.path.dirname(__file__), "static")
app.mount("/static", StaticFiles(directory=static_dir), name="static")

@app.get("/")
async def root():
    return FileResponse(os.path.join(static_dir, "login.html"))