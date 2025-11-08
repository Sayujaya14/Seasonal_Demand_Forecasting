from fastapi import FastAPI
import uvicorn
from function import Category_page,Inventory_details_page,CPU_details_page,RAM_details_page,Storage_details_page,VideoCard_details_page,MotherBoard_details_page
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import json

app = FastAPI()



permitted = [
    '*'
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=permitted,
    allow_credentials=True,
    allow_headers=["*"],
    allow_methods=["*"]
)

@app.get("/")
async def send_root():
    return {"message": "Welcome to Backend System"}

Category = Category_page()

@app.get("/category_params")
async def get_category_inp(Status: str = None,StartDate: str = None, EndDate: str = None , Warehouse : str = None):
    Category.set_params(Status=Status,StartDate=StartDate, EndDate=EndDate, Warehouse=Warehouse)
    return {"message": "Parameters set", "params": {"StartDate": StartDate, "EndDate": EndDate}}

@app.post("/category")
async def read_category():
    out = Category.send_data()
    return out

inventory = Inventory_details_page()

# Request body model for input validation
class inventoryParams(BaseModel):
    StartDate: Optional[str]
    EndDate: Optional[str]
    Warehouse: Optional[list[dict]]


@app.post("/inventory")
async def process_inventory(params: inventoryParams):
    # Set parameters using the input
    # print(params.StartDate)
    print(params.Warehouse)
    inventory.set_params(StartDate=params.StartDate, EndDate=params.EndDate,Warehouse=[p['value'] for p in params.Warehouse])
    # Perform data processing and get the output
    out = inventory.send_data()
    # print(type(out))
    return out


# Inventory = Inventory_details_page()
# @app.get("/inventory_params")
# async def get_inventory_inp(StartDate: str = None, EndDate: str = None , Warehouse : str = None):
#     Inventory.set_params(StartDate=StartDate, EndDate=EndDate, Warehouse=Warehouse)
#     return {"message": "Parameters set", "params": {"StartDate": StartDate, "EndDate": EndDate}}

# @app.post("/inventory")
# async def read_inventory():
#     out = Inventory.send_data()
#     return out




cpu = CPU_details_page()

# Request body model for input validation
class cpuParams(BaseModel):
    StartDate: Optional[str]
    EndDate: Optional[str]

@app.post("/cpu")
async def process_cpu(params: cpuParams):
    # Set parameters using the input
    print(params)
    cpu.set_params(StartDate=params.StartDate, EndDate=params.EndDate)
    # Perform data processing and get the output
    out = cpu.send_data()
    return out


RAM = RAM_details_page()

# Request body model for input validation
class RAMParams(BaseModel):
    StartDate: Optional[str]
    EndDate: Optional[str]

@app.post("/ram")
async def process_RAM(params: RAMParams):
    # Set parameters using the input
    print(params)
    RAM.set_params(StartDate=params.StartDate, EndDate=params.EndDate)
    # Perform data processing and get the output
    out = RAM.send_data()
    return out


motherboard = MotherBoard_details_page()

# Request body model for input validation
class motherboardParams(BaseModel):
    StartDate: Optional[str]
    EndDate: Optional[str]

@app.post("/motherboard")
async def process_motherboard(params: motherboardParams):
    # Set parameters using the input
    print(params)
    motherboard.set_params(StartDate=params.StartDate, EndDate=params.EndDate)
    # Perform data processing and get the output
    out = motherboard.send_data()
    return out


Storage = Storage_details_page()

# Request body model for input validation
class StorageParams(BaseModel):
    StartDate: Optional[str]
    EndDate: Optional[str]

@app.post("/storage")
async def process_storage(params: StorageParams):
    # Set parameters using the input
    print(params)
    Storage.set_params(StartDate=params.StartDate, EndDate=params.EndDate)
    # Perform data processing and get the output
    out = Storage.send_data()
    return out


VC = VideoCard_details_page()

# Request body model for input validation
class VideoCardParams(BaseModel):
    StartDate: Optional[str]
    EndDate: Optional[str]

@app.post("/videocard")
async def process_videocard(params: VideoCardParams):
    # Set parameters using the input
    print(params)
    VC.set_params(StartDate=params.StartDate, EndDate=params.EndDate)
    # Perform data processing and get the output
    out = VC.send_data()
    return out

if __name__ == "__main__":
    uvicorn.run("app:app", host="0.0.0.0", port=8000, reload=True)
