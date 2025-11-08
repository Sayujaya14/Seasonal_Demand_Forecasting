import React, { useState, useEffect } from "react";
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
import axios from "axios";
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

const Dashboard6 = () => {
  const [dateRange, setDateRange] = useState([null, null]);
  const [responseData, setResponseData] = useState({});

  const fetchData = async () => {
    const Storage_params = {
      StartDate: dateRange[0] ? dateRange[0].toDateString() : "",
      EndDate: dateRange[1] ? dateRange[1].toDateString() : "",
    };

    try {
      // Single POST request to set parameters and get processed data
      const response = await axios.post("http://localhost:8000/storage", Storage_params);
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
  //   demand: Array(60)
  //     .fill(0)
  //     .map(() => Math.floor(Math.random() * 100) + 80),
  // };

  // const topProducts = [
  //   { name: "Corsair Dominator Platinum", type: "SSD", capacity: "512GB", releaseDate: "2020-01" },
  //   { name: "G.Skill Trident Z", type: "HDD", capacity: "1TB", releaseDate: "2021-05" },
  //   { name: "Crucial", type: "SSD", capacity: "256GB", releaseDate: "2022-08" },
  //   { name: "G.Skill Ripjaws 4 Series", type: "HDD", capacity: "2TB", releaseDate: "2023-03" },
  //   { name: "Corsair Vengeance Pro", type: "SSD", capacity: "1TB", releaseDate: "2024-07" },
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
  //     demand: dummyData.demand[startIndex + index],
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
          Storage Dashboard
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
              Stock Levels vs. Demand Over Time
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



<Card
  sx={{
    padding: "20px",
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
      fontWeight: "bolder",
    }}
  >
    Storage Inventory
  </Typography>
  {/* Horizontal Line */}
  <Box
    sx={{
      height: "1px",
      backgroundColor: "#ddd",
      margin: "10px 0",
    }}
  />
  {responseData?.Storage_table && responseData.Storage_table.length > 0 ? (
    <TableContainer>
      <Table sx={{ borderCollapse: "collapse" }}>
        <TableHead>
          <TableRow sx={{ backgroundColor: "#384988" }}>
            <TableCell
              sx={{
                color: "white",
                fontWeight: "bold",
                border: "1px solid #ccc",
              }}
            >
              Product Name
            </TableCell>
            <TableCell
              sx={{
                color: "white",
                fontWeight: "bold",
                border: "1px solid #ccc",
              }}
            >
              Type
            </TableCell>
            <TableCell
              sx={{
                color: "white",
                fontWeight: "bold",
                border: "1px solid #ccc",
              }}
            >
              Capacity
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {responseData.Storage_table.map((storage, index) => (
            <TableRow
              key={index}
              sx={{
                "&:nth-of-type(even)": { backgroundColor: "#f5f5f5" },
                "&:hover": { backgroundColor: "#e0f7fa" },
              }}
            >
              <TableCell sx={{ border: "1px solid #ccc", padding:"5px" }}>
                {storage.ProductName}
              </TableCell>
              <TableCell sx={{ border: "1px solid #ccc", padding:"5px" }}>
                {storage.Type}
              </TableCell>
              <TableCell sx={{ border: "1px solid #ccc", padding:"5px" }}>
                {storage.Capacity}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  ) : (
    <Typography sx={{ color: "#384988", textAlign: "center", marginTop: "20px" }}>
      No motherboard data available.
    </Typography>
  )}
</Card>
        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard6;
