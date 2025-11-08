from sklearn.base import BaseEstimator,RegressorMixin
from statsmodels.tsa.seasonal import STL
from statsmodels.tsa.stattools import acf
import numpy as np
import pandas as pd

#Seasonality function

def seasonality_finder(data):
    seasonal_period = 12  
    stl = STL(data['OrderItemQuantity'], period=seasonal_period)
    result = stl.fit()
    seasonal_period = 12  
    stl = STL(data['OrderItemQuantity'], period=seasonal_period)
    result = stl.fit()
    seasonal_component = result.seasonal
    acf_values = acf(seasonal_component, nlags=30)
    seasonal_period = np.argmax(acf_values[1:]) + 1
    Seasonality_period = seasonal_period

    return Seasonality_period

# Indexing Function

def indexer(X):
        Data = pd.Series(
        data=X['OrderItemQuantity'].values,  
        index=X['OrderDate'],               
        name='OrderItemQuantity')
        return Data

# Simple exponential Smoothening

from statsmodels.tsa.holtwinters import ExponentialSmoothing

class SES_Pipeline(BaseEstimator,RegressorMixin):

    def __init__(self):
        self.model = None
    
    def fit(self,X,y=None):
        inp = X[['OrderDate','OrderItemQuantity']]
        inp = indexer(inp)
        self.model = ExponentialSmoothing(inp, trend=None, seasonal=None, initialization_method="estimated")
        self.results = self.model.fit()
        return self
    
    def predict(self,X,nsteps):
        predictions = self.results.forecast(steps=nsteps)
        return predictions



# Arima Model

from statsmodels.tsa.arima.model import ARIMA
from pmdarima import auto_arima

class Arima_pipeline(BaseEstimator,RegressorMixin):
    
    def __init__(self):
        self.model = None
        self.order = None

    def fit(self,X,y=None):
        inp = X[['OrderDate','OrderItemQuantity']]
        inp = indexer(inp)
        auto_model = auto_arima(inp, seasonal=False, trace=False, error_action='ignore')
        self.order = auto_model.order
        self.model = ARIMA(inp, order=self.order)
        self.results = self.model.fit()
        return self
    
    def predict(self,X,nsteps):

        predictions = self.results.forecast(steps=nsteps)
        return predictions

# Arimax Model

from statsmodels.tsa.arima.model import ARIMA
from pmdarima import auto_arima

class Arimax_pipeline(BaseEstimator,RegressorMixin):
    
    def __init__(self):
        self.model = None
        self.order = None

    def fit(self,X,y=None):
        exog = X[['CountryName','ProductListPrice']]
        inp = X[['OrderDate','OrderItemQuantity']]
        inp = indexer(inp)
        exog.index = inp.index

        auto_model = auto_arima(inp, seasonal=False, trace=False, exogenous=exog, error_action='ignore')
        self.order = auto_model.order
        
        self.model = ARIMA(inp, order=auto_model.order, exog=exog)
        self.results = self.model.fit()
        return self
    
    def predict(self,X,nsteps,exog):

        predictions = self.results.forecast(steps=nsteps,exog=exog)
        return predictions



# Holt Winters Model


from statsmodels.tsa.holtwinters import ExponentialSmoothing

class Holt_winters_pipeline(BaseEstimator,RegressorMixin):

    def __init__(self):
        self.model = None
    
    def fit(self,X,y=None):
        seasonality = seasonality_finder(X)
        if len(X) < seasonality * 2:  # Ensure enough data for at least 2 seasonal cycles
            raise ValueError(f"Not enough data for seasonal period {seasonality}. Data points needed: {seasonality * 2}")
        inp = X[['OrderDate','OrderItemQuantity']]
        inp = indexer(inp)
        self.model = ExponentialSmoothing(inp, trend='add', seasonal='add', seasonal_periods= seasonality, initialization_method='legacy-heuristic')
        self.results = self.model.fit()
        return self
    
    def predict(self,X,nsteps):
        predictions = self.results.forecast(steps = nsteps)
        return predictions





        


        
