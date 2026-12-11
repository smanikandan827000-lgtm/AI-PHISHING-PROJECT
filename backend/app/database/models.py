from sqlalchemy import Column, Integer, String, DateTime, Text
from datetime import datetime
from backend.app.database.connection import Base


class ScanHistory(Base):
    __tablename__ = "scan_history"

    id = Column(Integer, primary_key=True, index=True)
    url = Column(String(2048), nullable=False)
    status = Column(String(50), nullable=False)
    risk_score = Column(Integer, nullable=False)
    reasons = Column(Text, nullable=True)
    scanned_at = Column(DateTime, default=datetime.utcnow)