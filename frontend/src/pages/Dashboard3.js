import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
} from "@mui/material";
import {
  LocalizationProvider,
  DateRangePicker,
} from "@mui/x-date-pickers-pro";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Label,
} from "recharts";

const Dashboard3 = () => {
  const [dateRange, setDateRange] = useState([null, null]);
  const [responseData, setResponseData] = useState({});

  const fetchData = async () => {
    const cpu_params = {
      StartDate: dateRange[0] ? dateRange[0].toDateString() : "",
      EndDate: dateRange[1] ? dateRange[1].toDateString() : "",
    };

    try {
      // Single POST request to set parameters and get processed data
      const response = await axios.post("http://localhost:8000/cpu", cpu_params);
      console.log("POST Response data:", response.data);

      // Update the state with the received data
      setResponseData(JSON.parse(response.data));
    } catch (error) {
      console.error("Error fetching data:", error);
      setResponseData("Failed to load data");
    }
  };

  useEffect(() => {
    fetchData(); // Call the single POST request when the component loads or dateRange changes
  }, [dateRange]);

  console.log(responseData);

  const transformedData = responseData.forecast
    ? responseData.forecast.date.map((d, i) => ({
        date: d,
        demand: responseData.forecast.demand[i],
        stock: responseData.forecast.stock[i],
      }))
    : [];
  // const [filteredData, setFilteredData] = useState([]);
  // const [filteredProducts, setFilteredProducts] = useState([]);

  // const dummyData = {
  //   labels: [...Array(60).keys()].map(
  //     (i) => `202${Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, "0")}`
  //   ),
  //   stock: Array(60)
  //     .fill(0)
  //     .map(() => Math.floor(Math.random() * 100) + 100),
  //   predicted: Array(60)
  //     .fill(0)
  //     .map(() => Math.floor(Math.random() * 100) + 80),
  // };

  // const topProducts = [
  //   { name: "Intel Xeon E5-2699 V3 (OEM/Tray)", speed: "3.5 GHz", cores: 8, releaseDate: "2020-01" },
  //   { name: "Intel Xeon E5-2697 V3", speed: "4.0 GHz", cores: 6, releaseDate: "2021-05" },
  //   { name: "AMD Opteron 6378", speed: "2.8 GHz", cores: 12, releaseDate: "2022-08" },
  //   { name: "Intel Core i7-4770K", speed: "3.2 GHz", cores: 10, releaseDate: "2023-03" },
  //   { name: "Intel Xeon E5-2640 V3", speed: "3.7 GHz", cores: 8, releaseDate: "2024-07" },
  // ];

  // useEffect(() => {
  //   const [startDate, endDate] = dateRange;

  //   const startIndex = startDate
  //     ? dummyData.labels.findIndex((label) => label >= startDate.toISOString().slice(0, 7))
  //     : 0;
  //   const endIndex = endDate
  //     ? dummyData.labels.findIndex((label) => label >= endDate.toISOString().slice(0, 7)) + 1
  //     : dummyData.labels.length;

  //   const chartData = dummyData.labels.slice(startIndex, endIndex).map((label, index) => ({
  //     label,
  //     stock: dummyData.stock[startIndex + index],
  //     predicted: dummyData.predicted[startIndex + index],
  //   }));

  //   setFilteredData(chartData);

  //   const filtered = topProducts.filter(
  //     (product) =>
  //       (!startDate || product.releaseDate >= startDate.toISOString().slice(0, 7)) &&
  //       (!endDate || product.releaseDate <= endDate.toISOString().slice(0, 7))
  //   );

  //   setFilteredProducts(filtered);
  // }, [dateRange]);

  return (
    <Box
      sx={{
        marginLeft: "290px",
        display: "flex",
        flexDirection: "row",
        backgroundColor: "#F7F9FC",
      }}
    >
      {/* Main Content */}
      <Box sx={{ flex: 1, padding: "10px", overflowY: "auto" }}>
        <Typography
          variant="h4"
          sx={{
            color: "#384988",
            textAlign: "center",
            marginBottom: "10px",
            fontWeight: "bold",
          }}
        >
          CPU Dashboard
        </Typography>

        {/* Date Range Picker Section */}
        <Box
          sx={{
            marginBottom: 1,
            backgroundColor: "white",
            borderRadius: "8px",
            boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
            padding: "10px",
          }}
        >
          <Typography sx={{ marginBottom: "10px", color: "#384988", fontWeight: "bold" }}>
            Select Date Range
          </Typography>
          <LocalizationProvider dateAdapter={AdapterDateFns}>
            <DateRangePicker
              startText="Start Date"
              endText="End Date"
              value={dateRange}
              onChange={(newValue) => setDateRange(newValue)}
              renderInput={(startProps, endProps) => (
                <Box sx={{ display: "flex", gap: 1 }}>
                  <TextField {...startProps} variant="outlined" fullWidth />
                  <TextField {...endProps} variant="outlined" fullWidth />
                </Box>
              )}
            />
          </LocalizationProvider>
        </Box>

        <Box sx={{ display: "flex", gap: 1 }}>
        <Box
  sx={{
    padding: "20px",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
    borderRadius: "8px",
    backgroundColor: "white",
    flex: 2,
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
              Stock vs. Predicted Levels Over Time
            </Typography>
            {/* Horizontal Line */}
            <Box
              sx={{
                height: "1px",
                backgroundColor: "#ddd",
                margin: "10px 0",
              }}
            />
  <ResponsiveContainer width="100%" height={400}>
    <LineChart data={transformedData}>
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="date">
        <Label
          value="Time (Months)"
          offset={-5}
          position="insideBottom"
          style={{ fill: "#384988", fontWeight: "bold" }}
        />
      </XAxis>
      <YAxis>
        <Label
          value="Quantity"
          angle={-90}
          position="insideLeft"
          style={{ fill: "#384988", fontWeight: "bold" }}
        />
      </YAxis>
      <Tooltip />
      <Legend layout="horizontal" verticalAlign="top" align="center" />
      <Line type="monotone" dataKey="stock" stroke="#3880ff" dot={false} />
      <Line type="monotone" dataKey="demand" stroke="#ff6384" dot={false} />
    </LineChart>
  </ResponsiveContainer>
</Box>



          {/* Top Products Table */}
          <Card
  sx={{
    padding: "10px",
    boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
    borderRadius: "8px",
    backgroundColor: "white",
    flex: 1,
  }}
>
  <Typography
    variant="h6"
    sx={{
      color: "#384988",
      textAlign: "left",
      fontWeight: "bolder",  // Set this to "bolder" or any weight as desired
    }}
  >
    Top Selling Products
  </Typography>
  {/* Horizontal Line */}
  <Box
    sx={{
      height: "1px",
      backgroundColor: "#ddd",
      margin: "10px 0",
    }}
  />
  {/* Top Selling Products Table with Scrollable Container */}
  {responseData?.CPU_table && responseData.CPU_table.length > 0 ? (
    <TableContainer sx={{ maxHeight: "400px", overflowY: "auto" }}>
      <Table sx={{ borderCollapse: "collapse", width: "100%" }} stickyHeader>
        <TableHead>
          <TableRow sx={{ backgroundColor: "#384988" }}>
            <TableCell
              sx={{
                color: "white",
                backgroundColor: "#384988",
                fontWeight: "bold",
                border: "1px solid #ccc",
                whiteSpace: "nowrap", // Prevents text from wrapping
              }}
            >
              Product Name
            </TableCell>
            <TableCell
              sx={{
                color: "white",
                backgroundColor: "#384988",
                fontWeight: "bold",
                border: "1px solid #ccc",
                whiteSpace: "nowrap", // Prevents text from wrapping
              }}
            >
              Speed
            </TableCell>
            <TableCell
              sx={{
                color: "white",
                backgroundColor: "#384988",
                fontWeight: "bold",
                border: "1px solid #ccc",
                whiteSpace: "nowrap", // Prevents text from wrapping
              }}
            >
              Cores
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {responseData.CPU_table.map((product, index) => (
            <TableRow
              key={index}
              sx={{
                "&:nth-of-type(even)": { backgroundColor: "#f5f5f5" },
                "&:hover": { backgroundColor: "#e0f7fa" },
              }}
            >
              <TableCell sx={{ border: "1px solid #ccc", padding: "5px" }}>
                {product.ProductName}
              </TableCell>
              <TableCell sx={{ border: "1px solid #ccc", padding: "5px" }}>
                {product.Speed}
              </TableCell>
              <TableCell sx={{ border: "1px solid #ccc", padding: "5px" }}>
                {product.Cores}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  ) : (
    <Typography sx={{ color: "#384988", textAlign: "center", marginTop: "20px" }}>
      No Top Selling Products data available.
    </Typography>
  )}
</Card>

        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard3;
