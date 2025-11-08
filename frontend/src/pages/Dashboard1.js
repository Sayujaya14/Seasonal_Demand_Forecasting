import React, { useState ,useEffect} from "react";
import { Box, Typography, Autocomplete, TextField } from "@mui/material";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateRangePicker } from "@mui/x-date-pickers-pro";
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import CircularProgress from '@mui/material/CircularProgress';
import { PieChart,Pie,Cell,BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Label } from 'recharts';
import { SouthAmerica, Warehouse } from "@mui/icons-material";
import axios from "axios";

const Dashboard1 = () => {
  // Options for the multiselect
  const options = [
    { value: "Southlake Texas", label: "Southlake Texas" },
    { value: "San Francisco", label: "San Francisco" },
    { value: "New Jersey", label: "New Jersey" },
    { value: "Seattle Washington", label: "Seattle Washington" },
    { value: "Toronto", label: "Toronto" },
    { value: "Sydney", label: "Sydney" },
    { value: "Mexico City", label: "Mexico City" },
    { value: "Beijing", label: "Beijing" },
    { value: "Bombay", label: "Bombay" },
  ];

  // State to manage selected values
  const [selectedOptions, setSelectedOptions] = useState([]);

  const [dateRange, setDateRange] = useState([null, null]); 

  // Default values
  const [fulfillmentRate, setFulfillmentRate] = useState(20); // Default fulfillment rate
  const [previousFulfillmentRate, setPreviousFulfillmentRate] = useState(12); // Default previous fulfillment rate
  const [responseData, setResponseData] = useState({});
  const [chartData,setchartData] = useState({})

  // const [filteredData, setFilteredData] = useState([]);

  // const [response, setResponse] = useState('');

  // console.log(dateRange[0].toDateString())
  // console.log(dateRange[0].getMonth())
  // console.log(dateRange[0].getYear())

  // Function to send data to the backend
  // const fetchData = async (startDate, endDate, warehouses) => {
  //   const requestData = {
  //     start_date: startDate ? startDate.toDateString() : '',
  //     end_date: endDate ? endDate.toDateString() : '',
  //     warehouses: warehouses.map(option => option.value),
  //   };

  //   try {
  //     const res = await fetch('http://127.0.0.1:8000/inventory', {
  //       method: 'POST',
  //       headers: {
  //         'Content-Type': 'application/json',
  //       },
  //       body: JSON.stringify(requestData),
  //     });

  //     const data = await res.json();
  //     setResponse(data); // Assuming the server responds with data in a JSON format 
  //   } catch (error) {
  //     console.error('Error:', error);
  //     setResponse('Error sending data');
  //   }
  // };

  // // useEffect to watch for changes in selectedOptions or dateRange
  // useEffect(() => {
  //     fetchData(dateRange[0], dateRange[1], selectedOptions);
  //   }, [dateRange, selectedOptions]); // Dependency array will trigger when either dateRange or selectedOptions changes

  
  // // Dependency array will trigger when either dateRange or selectedOptions changes

  
  
  
  



  // Color logic for Customer Fulfillment Rate
  const fulfillmentColor = fulfillmentRate < 60 ? "red" : "green";

  // Logic for secondary value and arrows
  let secondaryValue = null;
  let arrowDirection = null;
  let boxColor = null;
  let textColor = null;

  if (previousFulfillmentRate !== null && fulfillmentRate !== previousFulfillmentRate) {
    const change = fulfillmentRate - previousFulfillmentRate;
    secondaryValue = `${Math.abs(change).toFixed(1)}%`; // Display percentage change
    if (change > 0) {
      arrowDirection = <ArrowUpwardIcon sx={{ color: "green", fontSize: "20px" }} />;
      boxColor = "#a8d08d"; // Light green for increasing rate
      textColor = "green";
    } else {
      arrowDirection = <ArrowDownwardIcon sx={{ color: "red", fontSize: "20px" }} />;
      boxColor = "#f8d7da"; // Light red for decreasing rate
      textColor = "red";
    }
  }

  // Default values for statistics
  const [stockOutRate, setStockOutRate] = useState(18); // Default stock out rate
  const [previousStockOutRate, setPreviousStockOutRate] = useState(16); // Default previous stock out rate

  const [turnoverRate, setTurnoverRate] = useState(3.5); // Default inventory turnover rate
  const [previousTurnoverRate, setPreviousTurnoverRate] = useState(3.2); // Default previous turnover rate

  // Stock Out Rate Color Logic
  const stockOutRateColor = stockOutRate < 20 ? "red" : "green";

  // Inventory Turnover Rate Color Logic
  const turnoverRateColor = turnoverRate > 3 ? "green" : "red";

  // Logic for secondary values and arrows for Stock Out Rate
  let stockOutSecondaryValue = null;
  let stockOutArrowDirection = null;
  let stockOutBoxColor = null;
  let stockOutTextColor = null;

  if (previousStockOutRate !== null && stockOutRate !== previousStockOutRate) {
    const change = stockOutRate - previousStockOutRate;
    stockOutSecondaryValue = `${Math.abs(change).toFixed(1)}%`; // Display change in value
    if (change > 0) {
      stockOutArrowDirection = <ArrowUpwardIcon sx={{ color: "red", fontSize: "20px" }} />;
      stockOutBoxColor = "#f8d7da"; // Light red for increasing
      stockOutTextColor = "red";
    } else {
      stockOutArrowDirection = <ArrowDownwardIcon sx={{ color: "green", fontSize: "20px" }} />;
      stockOutBoxColor = "#a8d08d"; // Light green for decreasing
      stockOutTextColor = "green";
    }
  }

  // Logic for secondary values and arrows for Inventory Turnover Rate
  let turnoverSecondaryValue = null;
  let turnoverArrowDirection = null;
  let turnoverBoxColor = null;
  let turnoverTextColor = null;

  if (previousTurnoverRate !== null && turnoverRate !== previousTurnoverRate) {
    const change = turnoverRate - previousTurnoverRate;
    turnoverSecondaryValue = `${Math.abs(change).toFixed(1)}`; // Display change in value
    if (change > 0) {
      turnoverArrowDirection = <ArrowUpwardIcon sx={{ color: "green", fontSize: "20px" }} />;
      turnoverBoxColor = "#a8d08d"; // Light green for increasing
      turnoverTextColor = "green";
    } else {
      turnoverArrowDirection = <ArrowDownwardIcon sx={{ color: "red", fontSize: "20px" }} />;
      turnoverBoxColor = "#f8d7da"; // Light red for decreasing
      turnoverTextColor = "red";
    }
  }
  // const chartData = options.map(option => {
  //   return {
  //     warehouse: option.label,
  //     shipped: Math.floor(Math.random() * 150), // Replace with actual data logic
  //     pending: Math.floor(Math.random() * 50),
  //     cancelled: Math.floor(Math.random() * 20),
  //   };
  // });
  
  // const [filteredChartData, setFilteredChartData] = useState([]);

  // const filteredChartData = selectedOptions.map(option => {
  //   return {
  //     warehouse: option.label,
  //     shipped: Math.floor(Math.random() * 150), // Replace with actual data logic
  //     pending: Math.floor(Math.random() * 50),
  //     cancelled: Math.floor(Math.random() * 20),
  //   };
  // });
  
  // const [progressPercent,setprogressPercent] = useState(0)
  const [completedOrders,setcompletedOrders] = useState(29837); // Dummy value for completed orders
  const [predictedOrders,setpredictedOrders] = useState(98734); // Dummy value for predicted orders
  const [progressPercent,setprogressPercent] = useState(0);

  const COLORS = ['#4682B4', '#483D8B', '#87CEFA', '#20B2AA','#008080'];

  const [donutData,setdonutData]=useState([
    { name: 'CPU', value: Math.floor(Math.random() * 100) },
    { name: 'MotherBoard', value: Math.floor(Math.random() * 100) },
    { name: 'RAM', value: Math.floor(Math.random() * 100) },
    { name: 'Storage', value: Math.floor(Math.random() * 100) },
    { name: 'VideoCard', value: Math.floor(Math.random() * 100) },
  ])
  

  useEffect(() => {
    // setFulfillmentRate(Math.floor(Math.random() * 100))
    // setPreviousFulfillmentRate(Math.floor(Math.random() * 100))

    // setStockOutRate(Math.floor(Math.random() * 100))
    // setPreviousStockOutRate(Math.floor(Math.random() * 100))

    // setTurnoverRate(Math.floor(Math.random() * 100))
    // setPreviousTurnoverRate(Math.floor(Math.random() * 100))


    // setdonutData( [
    //   { name: 'CPU', value: Math.floor(Math.random() * 100) },
    //   { name: 'MotherBoard', value: Math.floor(Math.random() * 100) },
    //   { name: 'RAM', value: Math.floor(Math.random() * 100) },
    //   { name: 'Storage', value: Math.floor(Math.random() * 100) },
    //   { name: 'VideoCard', value: Math.floor(Math.random() * 100) },
    // ])

  }, [dateRange, selectedOptions]); 

  

  const fetchData = async () => {
    const inventory_params = {
      StartDate: dateRange[0] ? dateRange[0].toDateString() : "",
      EndDate: dateRange[1] ? dateRange[1].toDateString() : "",
      Warehouse: selectedOptions
    };

    try {
      const response = await axios.post("http://localhost:8000/inventory", inventory_params);
      console.log("POST Response data:", response.data);
  
      // Update the state with the received data
      setResponseData(JSON.parse(response.data));
  
      // Safely access customer_fullfillment directly from the response
      const { customer_fullfillment,inventory_distribution,inventory_turnover_ratio,shipping_status,stock_out_rate } = JSON.parse(response.data);
  
      if (customer_fullfillment) {
        setFulfillmentRate(customer_fullfillment.Present || 0); // Default to 0 if undefined
        setPreviousFulfillmentRate(customer_fullfillment.Previous || 0);
      }

      if (inventory_turnover_ratio) {
        setTurnoverRate(inventory_turnover_ratio.Present || 0); // Default to 0 if undefined
        setPreviousTurnoverRate(inventory_turnover_ratio.Previous || 0);
      }

      if (stock_out_rate) {
        setStockOutRate(stock_out_rate.Present || 0); // Default to 0 if undefined
        setPreviousStockOutRate(stock_out_rate.Previous || 0);
      }

      if (shipping_status) {
        const chartDataArray = Object.entries(shipping_status).map(([warehouse, data]) => ({
          warehouse: warehouse, // The warehouse name (key in the object)
          shipped: data.Shipped, // Corresponding "Shipped" value
          pending: data.Pending, // Corresponding "Pending" value
          cancelled: data.Canceled, // Corresponding "Canceled" value
        }));
        setchartData(chartDataArray);
      }

      if (inventory_distribution) {
        const transformedData = Object.entries(inventory_distribution)
          .filter(([key, value]) => key !== "NaN" && value > 0) // Exclude "NaN" and any values less than or equal to 0
          .map(([key, value]) => ({
            name: key,
            value: value,
          }));
      
        setdonutData(transformedData);
      }

    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };


  useEffect(() => {
    fetchData(); // Call the single POST request when the component loads or dateRange changes

    setcompletedOrders(Math.floor(Math.random() * 10000))
    setpredictedOrders(Math.floor(Math.random() * 100000))
    setprogressPercent(parseInt(((completedOrders / predictedOrders) * 100).toFixed(0)))
    console.log(progressPercent)
  }, [dateRange,selectedOptions]);


  // useEffect(()=>{
  //   const [Previous,Present] = responseData.customer_fullfillment;
  //   console.log(Previous);
  //   // setFulfillmentRate(cust['Present']);
    
  // },[responseData]);
  // console.log(responseData['customer_fullfillment']);

  return (
    <div style={{ marginLeft:"290px"}}>
      <Typography
          variant="h4"
          sx={{ marginBottom: "10px", color: "#384988", textAlign: "center",fontWeight:"Bolder" }}
        >
          Inventory Dashboard
        </Typography>
      <Box sx={{ padding: "10px",display:"flex" }}>
        
        <div style={{display:"flex",flexDirection:"column"}}>
        <Box
          sx={{
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
            padding: "10px 20px",
            width: "100vh"
          }}
        >
          {/* Filters Section */}
          <Box
            sx={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "20px",
              marginBottom: "20px",
            }}
          >
            {/* Multiselect Section */}
            <Box sx={{ flex: 1 }}>
              <Typography
                sx={{ marginBottom: "20px", color: "#384988" }}
              >
                Warehouse Name
              </Typography>
              <Autocomplete
                multiple
                options={options.filter(option => !selectedOptions.some(selected => selected.label === option.label))}
                getOptionLabel={(option) => option.label}
                value={selectedOptions}
                onChange={(event, newValue) => setSelectedOptions(newValue)}
                renderInput={(params,) => (
                  <TextField {...params} variant='outlined' label="Select options" />
                )}
              />
            </Box>

            {/* Date Range Picker Section */}
            <Box sx={{ flex: 1 }}>
              <Typography
                // variant="h6"
                sx={{ marginBottom: "20px", color: "#384988" }}
              >
                Date Range
              </Typography>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DateRangePicker
                  startText="Start Date"
                  endText="End Date"
                  value={dateRange}
                  onChange={(newValue) => setDateRange(newValue)}
                  renderInput={(startProps, endProps) => (
                    <>
                      <TextField
                        {...startProps}
                        variant="outlined"
                        sx={{ marginRight: "10px", width: "calc(50% - 10px)" }}
                      />
                      <TextField
                        {...endProps}
                        variant="outlined"
                        sx={{ width: "calc(50% - 10px)" }}
                      />
                    </>
                  )}
                />
              </LocalizationProvider>
            </Box>
          </Box>

          {/* Horizontal Line */}
          <Box
            sx={{
              height: "1px",
              backgroundColor: "#ddd",
              margin: "10px 0",
            }}
          />

          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px" }}>
            {/* Statistic 1 */}
            <Box
              sx={{
                backgroundColor: "white",
                borderRadius: "8px",
                padding: "10px",
                textAlign: "center",
                flex: 1,
              }}
            >
              <Typography 
              // variant="h6"
              sx={{ color: "#384988", fontWeight: "bolder" }}>
                Customer Fulfillment Rate
              </Typography>
              
              {/* Main value and secondary box in the same row */}
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Typography
                  variant="h5"
                  sx={{ color: fulfillmentColor, fontWeight: "bold", marginRight: "5px" }}
                >
                  {fulfillmentRate}%
                </Typography>

                {/* Secondary value and arrow */}
                {secondaryValue && (
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: boxColor, // Light green or red
                      borderRadius: "4px",
                      padding: "5px",
                      color: textColor, // Green or red for text
                      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                    }}
                  >
                    <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                      {secondaryValue}
                    </Typography>
                    {arrowDirection}
                  </Box>
                )}
              </Box>
            </Box>

            {/* Statistic 2 (Stock Out Rate) */}
            <Box sx={{ backgroundColor: "white", borderRadius: "8px", padding: "10px", textAlign: "center", flex: 1 }}>
              <Typography sx={{ color: "#384988", fontWeight: "bolder" }}>Stock Out Rate</Typography>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Typography variant="h5" sx={{ color: stockOutRateColor, fontWeight: "bold", marginRight: "5px" }}>
                  {stockOutRate}%
                </Typography>
                {stockOutSecondaryValue && (
                  <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: stockOutBoxColor,
                    borderRadius: "4px",
                    padding: "5px",
                    color: stockOutTextColor,
                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  }}>
                    <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                      {stockOutSecondaryValue}
                    </Typography>
                    {stockOutArrowDirection}
                  </Box>
                )}
              </Box>
            </Box>

            {/* Statistic 3 (Inventory Turnover Rate) */}
            <Box sx={{ backgroundColor: "white", borderRadius: "8px", padding: "10px", textAlign: "center", flex: 1 }}>
              <Typography sx={{ color: "#384988", fontWeight: "bolder" }}>Inventory Turnover Rate</Typography>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Typography variant="h5" sx={{ color: turnoverRateColor, fontWeight: "bold", marginRight: "5px" }}>
                  {turnoverRate}
                </Typography>
                {turnoverSecondaryValue && (
                  <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: turnoverBoxColor,
                    borderRadius: "4px",
                    padding: "5px",
                    color: turnoverTextColor,
                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  }}>
                    <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                      {turnoverSecondaryValue}
                    </Typography>
                    {turnoverArrowDirection}
                  </Box>
                )}
              </Box>
            </Box>
          </Box>
        </Box>
        <Box
          sx={{
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
            padding: "10px 20px",
            marginTop: "10px",
            display: "flex", // Ensures the Box adapts to its children
            flexDirection: "column", // Stack child elements vertically
            // alignItems: "center", // Center children horizontally
            width: "fit-content", // Shrinks the Box to fit its content
          }}
        >
          <Typography
            variant="h6"
            sx={{
              // marginBottom: "20px",
              color: "#384988",
              textAlign: "left",
              fontWeight: "bolder",
            }}
          >
            Order Status Overview
          </Typography>
          {/* Horizontal Line */}
          <Box
            sx={{
              height: "1px",
              backgroundColor: "#ddd",
              margin: "10px 0",
            }}
          />
          <ResponsiveContainer width={740} height={350}>
            <BarChart
              data={chartData}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <Legend
              layout="horizontal"
              verticalAlign="top"
              align="center"
            />
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="warehouse"
              tick={{ fontSize: 9 }} // Reduces the font size of the X-axis values
              >
              <Label
                value="Warehouse"
                offset={-5}
                position="insideBottom"
                style={{ textAnchor: "middle" }}
              />
            </XAxis>
            <YAxis>
              <Label
                value="Count of Orders"
                angle={-90}
                position="insideLeft"
                style={{ textAnchor: "middle" }}
              />
            </YAxis>
            <Tooltip />
            <Legend />
              <Bar dataKey="shipped" fill="#483D8B" name="Shipped" />
              <Bar dataKey="pending" fill="#4682B4" name="Pending" />
              <Bar dataKey="cancelled" fill="#708090" name="Cancelled" />
            </BarChart>
          </ResponsiveContainer>
        </Box>
        </div>
        <div style={{display:"flex",flexDirection:"column",margin:" 0px 10px"}}>
          {/* Progress Circle Container */}
          <Box
          sx={{
            flex: "0 0 auto", // Fixed width container
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
            padding: "10px 20px",
            textAlign: "center",
            minWidth: "250px",
            // width: "100%",
          }}
        >
          <Typography
            variant="h6"
            sx={{
              // marginBottom: "20px",
              color: "#384988",
              fontWeight: "bolder",
              textAlign:"left"
            }}
          >
            Actual Sales vs Predicted Sales Percentage
          </Typography>
          {/* Horizontal Line */}
          <Box
            sx={{
              height: "1px",
              backgroundColor: "#ddd",
              margin: "10px 0",
            }}
          />
          {/* Wrapper for Circular Progress and Centered Text */}
          
          <Box sx={{ position: "relative", display: "inline-flex" }}>
            <CircularProgress
              variant="determinate"
              value={30} // Replace this with a dynamic value
              size={100}
              thickness={4}
              sx={{
                color: "#384988",
              }}
            />
            {/* Centered Percentage Text */}
            <Box
              sx={{
                top: 0,
                left: 0,
                bottom: 0,
                right: 0,
                position: "absolute",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="h6"
                component="div"
                sx={{
                  fontWeight: "bold",
                  color: "#384988",
                }}
              >
                {progressPercent} %
              </Typography>
            </Box>
          </Box>

          {/* Orders Information */}
          <Box sx={{ marginTop: "20px" }}>
            <Typography
              variant="body1"
              sx={{
                color: "#384988",
                marginBottom: "8px",
              }}
            >
              Orders: <strong>{completedOrders}</strong> units
            </Typography>
            <Typography
              variant="body1"
              sx={{
                color: "#384988",
              }}
            >
              Predicted Orders: <strong>{predictedOrders}</strong> units
            </Typography>
          </Box>
        </Box>

        {/* Donut Chart Section */}
<Box
  sx={{
    flex: "0 0 auto",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "10px",
    padding: "20px",
    backgroundColor: "white",
    borderRadius: "8px",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
  }}
>
<Typography
            variant="h6"
            sx={{
              // marginBottom: "20px",
              color: "#384988",
              fontWeight: "bolder",
              textAlign:"left"
            }}
          >
            Inventory Distribution
          </Typography>
          {/* Horizontal Line */}
          <Box
            sx={{
              height: "1px",
              backgroundColor: "#ddd",
              margin: "10px 0",
            }}
          />
  <ResponsiveContainer width="100%" height={273}>
    <PieChart>
      <Pie
        data={donutData}
        dataKey="value"
        nameKey="name"
        cx="50%"
        cy="50%"
        innerRadius={25}
        outerRadius={60}
        fill="#8884d8"
        paddingAngle={5}
        label={({ value, x, y }) => (
          <text
            x={x}
            y={y}
            fill="#000"
            fontSize={10}
            fontWeight="bold"
            textAnchor="middle"
            dominantBaseline="central"
          >
            {value}
          </text>
        )}
        labelLine={false} // Removes the connecting lines
      >
        {donutData.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  </ResponsiveContainer>
</Box>

        </div>
        </Box>
     </div>
  );
};

export default Dashboard1;

