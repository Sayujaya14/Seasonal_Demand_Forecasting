from sklearn.pipeline import Pipeline
from models import SES_Pipeline , Arima_pipeline , Arimax_pipeline , Holt_winters_pipeline
import pandas as pd
import numpy as np
import os
import joblib

#File Setup
def setup_files():
    
    try:
        os.mkdir("../Models")
    except:
        pass

#Storage 

def Storage_train(data):
    pipeline = Pipeline([
        ('model', Arimax_pipeline()) 
    ])
    pipeline.fit(X=data)
    with open(r"../Models/Storage.pkl", "wb") as f:
        joblib.dump(pipeline, f)

#Video Card

def VideoCard_train(data):
    pipeline = Pipeline([
        ('model',SES_Pipeline())
        ])  
    pipeline.fit(X=data)
    with open(r"../Models/VideoCard.pkl","wb") as f:
        joblib.dump(pipeline,f)


#Mother Board

def MotherBoard_train(data):
    pipeline = Pipeline([
        ('model', Arima_pipeline()) 
    ])
    pipeline.fit(X=data)
    with open(r"../Models/MotherBoard.pkl", "wb") as f:
        joblib.dump(pipeline, f)

#CPU

def CPU_train(data):
    pipeline = Pipeline([
        ('model', Holt_winters_pipeline())  
    ])
    pipeline.fit(X=data)
    with open(r"../Models/CPU.pkl", "wb") as f:
        joblib.dump(pipeline, f)

#RAM

def RAM_train(data):
    pipeline = Pipeline([
        ('model', Holt_winters_pipeline())  
    ])
    pipeline.fit(X=data)
    with open(r"../Models/RAM.pkl", "wb") as f:
        joblib.dump(pipeline, f)