#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
API سیستم پیش‌بینی قبولی دانشگاه
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional
import uvicorn
import json
from datetime import datetime
import os

# Import از ماژول پیش‌بینی
from ai_train import predict_by_parameters, UniversityAdmissionPredictor

# ایجاد برنامه FastAPI
app = FastAPI(
    title="سیستم پیش‌بینی قبولی دانشگاه",
    description="API برای پیش‌بینی احتمال قبولی در دانشگاه‌ها بر اساس رتبه کشوری",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# اضافه کردن CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# مدل‌های Pydantic برای ورودی و خروجی

class PredictionRequest(BaseModel):
    """مدل درخواست پیش‌بینی"""
    reshte: str = Field(..., description="نوع رشته", enum=["riazi", "tajrobi", "ensani"])
    sahmie: str = Field(..., description="نوع سهمیه", enum=["m1", "m2", "m3"])
    rotbe: int = Field(..., description="رتبه کشوری", gt=0)
    threshold: Optional[float] = Field(0.5, description="آستانه احتمال", ge=0.1, le=1.0)

class UniversityPrediction(BaseModel):
    """مدل نتیجه پیش‌بینی برای یک دانشگاه"""
    دانشگاه: str
    رشته: str
    احتمال_قبولی: float
    ترکیب: str

class PredictionResponse(BaseModel):
    """مدل پاسخ پیش‌بینی"""
    success: bool
    message: str
    request_info: PredictionRequest
    predictions: List[UniversityPrediction]
    statistics: dict
    timestamp: str

class HealthResponse(BaseModel):
    """مدل پاسخ وضعیت سلامت"""
    status: str
    message: str
    available_models: List[str]
    timestamp: str

class ErrorResponse(BaseModel):
    """مدل پاسخ خطا"""
    success: bool = False
    error: str
    details: Optional[str] = None
    timestamp: str

# توابع کمکی

def check_model_availability(reshte: str, sahmie: str) -> bool:
    """بررسی در دسترس بودن مدل"""
    model_filename = f"admission_model_1399_{reshte}_{sahmie}.joblib"
    return os.path.exists(model_filename)

def get_available_models() -> List[str]:
    """دریافت لیست مدل‌های موجود"""
    models = []
    for reshte in ["riazi", "tajrobi", "ensani"]:
        for sahmie in ["m1", "m2", "m3"]:
            if check_model_availability(reshte, sahmie):
                models.append(f"{reshte}_{sahmie}")
    return models

def calculate_statistics(predictions: List[dict]) -> dict:
    """محاسبه آمار کلی پیش‌بینی‌ها"""
    if not predictions:
        return {
            "total_predictions": 0,
            "max_probability": 0,
            "min_probability": 0,
            "average_probability": 0
        }
    
    probabilities = [p['احتمال_قبولی'] for p in predictions]
    
    return {
        "total_predictions": len(predictions),
        "max_probability": max(probabilities),
        "min_probability": min(probabilities),
        "average_probability": sum(probabilities) / len(probabilities)
    }

# API Endpoints

@app.get("/", response_model=dict)
async def root():
    """صفحه اصلی API"""
    return {
        "message": "سیستم پیش‌بینی قبولی دانشگاه",
        "version": "1.0.0",
        "docs": "/docs",
        "health": "/health",
        "predict": "/predict"
    }

@app.get("/health", response_model=HealthResponse)
async def health_check():
    """بررسی وضعیت سلامت API"""
    available_models = get_available_models()
    
    return HealthResponse(
        status="healthy" if available_models else "warning",
        message=f"API سالم است. {len(available_models)} مدل در دسترس",
        available_models=available_models,
        timestamp=datetime.now().isoformat()
    )

@app.post("/predict", response_model=PredictionResponse)
async def predict_admission(request: PredictionRequest):
    """پیش‌بینی احتمال قبولی"""
    
    try:
        # بررسی در دسترس بودن مدل
        if not check_model_availability(request.reshte, request.sahmie):
            raise HTTPException(
                status_code=404,
                detail=f"مدل برای {request.reshte}_{request.sahmie} یافت نشد"
            )
        
        # اجرای پیش‌بینی
        predictions = predict_by_parameters(
            request.reshte,
            request.sahmie,
            request.rotbe,
            request.threshold
        )
        
        # تبدیل نتایج به فرمت مناسب
        prediction_objects = [
            UniversityPrediction(**pred) for pred in predictions
        ]
        
        # محاسبه آمار
        statistics = calculate_statistics(predictions)
        
        return PredictionResponse(
            success=True,
            message=f"پیش‌بینی با موفقیت انجام شد. {len(predictions)} ترکیب یافت شد.",
            request_info=request,
            predictions=prediction_objects,
            statistics=statistics,
            timestamp=datetime.now().isoformat()
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"خطا در پیش‌بینی: {str(e)}"
        )

@app.get("/models", response_model=dict)
async def get_models():
    """دریافت لیست مدل‌های موجود"""
    available_models = get_available_models()
    
    models_info = {}
    for model in available_models:
        reshte, sahmie = model.split('_')
        model_path = f"admission_model_1399_{reshte}_{sahmie}.joblib"
        
        # دریافت اطلاعات فایل
        if os.path.exists(model_path):
            file_stats = os.stat(model_path)
            models_info[model] = {
                "file_path": model_path,
                "file_size": file_stats.st_size,
                "last_modified": datetime.fromtimestamp(file_stats.st_mtime).isoformat(),
                "reshte": reshte,
                "sahmie": sahmie
            }
    
    return {
        "available_models": models_info,
        "total_models": len(models_info),
        "timestamp": datetime.now().isoformat()
    }

@app.post("/batch_predict")
async def batch_predict(requests: List[PredictionRequest]):
    """پیش‌بینی دسته‌ای برای چندین درخواست"""
    
    results = []
    
    for i, request in enumerate(requests):
        try:
            # بررسی در دسترس بودن مدل
            if not check_model_availability(request.reshte, request.sahmie):
                results.append({
                    "index": i,
                    "success": False,
                    "error": f"مدل برای {request.reshte}_{request.sahmie} یافت نشد",
                    "request": request.dict()
                })
                continue
            
            # اجرای پیش‌بینی
            predictions = predict_by_parameters(
                request.reshte,
                request.sahmie,
                request.rotbe,
                request.threshold
            )
            
            # تبدیل نتایج
            prediction_objects = [
                UniversityPrediction(**pred) for pred in predictions
            ]
            
            # محاسبه آمار
            statistics = calculate_statistics(predictions)
            
            results.append({
                "index": i,
                "success": True,
                "request": request.dict(),
                "predictions": [p.dict() for p in prediction_objects],
                "statistics": statistics
            })
            
        except Exception as e:
            results.append({
                "index": i,
                "success": False,
                "error": str(e),
                "request": request.dict()
            })
    
    # محاسبه آمار کلی
    successful_predictions = [r for r in results if r["success"]]
    
    return {
        "batch_results": results,
        "summary": {
            "total_requests": len(requests),
            "successful": len(successful_predictions),
            "failed": len(results) - len(successful_predictions),
            "success_rate": len(successful_predictions) / len(requests) * 100
        },
        "timestamp": datetime.now().isoformat()
    }

@app.get("/stats", response_model=dict)
async def get_api_stats():
    """دریافت آمار کلی API"""
    available_models = get_available_models()
    
    # شمارش تعداد فایل‌های داده
    data_files = 0
    for year in ["1399", "1400", "1401"]:
        year_path = f"{year}/"
        if os.path.exists(year_path):
            data_files += len([f for f in os.listdir(year_path) if f.endswith('.csv')])
    
    return {
        "api_info": {
            "name": "سیستم پیش‌بینی قبولی دانشگاه",
            "version": "1.0.0",
            "description": "API برای پیش‌بینی احتمال قبولی در دانشگاه‌ها"
        },
        "models": {
            "total_available": len(available_models),
            "available_combinations": available_models,
            "supported_reshte": ["riazi", "tajrobi", "ensani"],
            "supported_sahmie": ["m1", "m2", "m3"]
        },
        "data": {
            "total_data_files": data_files,
            "years_covered": ["1399", "1400", "1401"]
        },
        "endpoints": {
            "GET /": "صفحه اصلی",
            "GET /health": "بررسی سلامت",
            "POST /predict": "پیش‌بینی تکی",
            "POST /batch_predict": "پیش‌بینی دسته‌ای",
            "GET /models": "لیست مدل‌ها",
            "GET /stats": "آمار API"
        },
        "timestamp": datetime.now().isoformat()
    }

# اجرای سرور
if __name__ == "__main__":
    print("🚀 راه‌اندازی API سیستم پیش‌بینی قبولی دانشگاه...")
    print("📚 مستندات API: http://localhost:8000/docs")
    print("🔍 ReDoc: http://localhost:8000/redoc")
    
    uvicorn.run(
        "api:app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
