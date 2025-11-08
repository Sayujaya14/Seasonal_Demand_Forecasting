import React, { useState,useEffect } from "react";
import { Bar } from "react-chartjs-2";
import ArrowUpwardIcon from '@mui/icons-material/ArrowUpward';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DateRangePicker } from "@mui/x-date-pickers-pro";
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import {
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Button,
  Typography,
  Grid,
  Tabs,
  Tab,
  Autocomplete,
  TextField,
  Card
} from "@mui/material";

// Register Chart.js components
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

// const shipmentData = {
//   // Mock data structure
//   "2023": {
//     January: { "Warehouse A": {}, "Warehouse B": {} },
//     February: { "Warehouse A": {}, "Warehouse B": {} },
//   },
//   "2024": { January: { "Warehouse A": {}, "Warehouse B": {} } },
// };

// const productData = {
//   "2023": {
//     January: { "Warehouse A": [], "Warehouse B": [] },
//   },
// };

const Filters = ({
  dateRange,
  selectedWarehouse,
  warehouseOptions = [],
  onDateRangeChange,
  onWarehouseChange,
}) => (
  <Box
    sx={{
      backgroundColor: "white",
      padding: "10px",
      borderRadius: "8px",
      boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
      marginBottom: "10px",
    }}
  >
    <Grid container spacing={2}>
      {/* Date Range Picker */}
      <Grid item xs={12} sm={6}>
        <Typography sx={{ marginBottom: "8px", color: "#384988" }}>
          Date Range
        </Typography>
        <LocalizationProvider dateAdapter={AdapterDateFns}>
          <DateRangePicker
            startText="Start Date"
            endText="End Date"
            value={dateRange}
            onChange={onDateRangeChange}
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
      </Grid>

      {/* Warehouse Selection */}
      <Grid item xs={12} sm={6}>
        <Typography sx={{ marginBottom: "8px", color: "#384988" }}>
          Warehouse Name
        </Typography>
        <Autocomplete
          options={warehouseOptions} // List of all warehouses
          getOptionLabel={(option) => option.label}
          value={warehouseOptions.find((option) => option.value === selectedWarehouse) || null}
          onChange={(event, newValue) =>
            onWarehouseChange(newValue ? newValue.value : "")
          }
          renderInput={(params) => (
            <TextField
              {...params}
              variant="outlined"
              placeholder="Select Warehouse"
              fullWidth
            />
          )}
        />
      </Grid>
    </Grid>
  </Box>
);





// Tabbed Container Component
// Tabbed Container Component
const TabbedContainer = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [ShippedRate, setShippedRate] = useState(3.5); // Default inventory Shipped rate
  const [previousShippedRate, setPreviousShippedRate] = useState(3.2); // Default previous Shipped rate
  const [PendingRate, setPendingRate] = useState(5.5); // Default inventory Pending rate
  const [previousPendingRate, setPreviousPendingRate] = useState(5.0); // Default previous Pending rate
  const [CancelledRate, setCancelledRate] = useState(2.0); // Default inventory Cancelled rate
  const [previousCancelledRate, setPreviousCancelledRate] = useState(2.5); // Default previous Cancelled rate

  const ShippedRateColor = ShippedRate > 3 ? "green" : "red";
  const PendingRateColor = PendingRate > 5 ? "green" : "red";
  const CancelledRateColor = CancelledRate > 2 ? "green" : "red";

  // Logic for secondary values and arrows for Inventory Shipped Rate
  let ShippedSecondaryValue = null;
  let ShippedArrowDirection = null;
  let ShippedBoxColor = null;
  let ShippedTextColor = null;

  if (previousShippedRate !== null && ShippedRate !== previousShippedRate) {
    const change = ShippedRate - previousShippedRate;
    ShippedSecondaryValue = `${Math.abs(change).toFixed(1)}`; // Display change in value
    if (change > 0) {
      ShippedArrowDirection = <ArrowUpwardIcon sx={{ color: "green", fontSize: "20px" }} />;
      ShippedBoxColor = "#a8d08d"; // Light green for increasing
      ShippedTextColor = "green";
    } else {
      ShippedArrowDirection = <ArrowDownwardIcon sx={{ color: "red", fontSize: "20px" }} />;
      ShippedBoxColor = "#f8d7da"; // Light red for decreasing
      ShippedTextColor = "red";
    }
  }

  // Logic for secondary values and arrows for Inventory Pending Rate
  let PendingSecondaryValue = null;
  let PendingArrowDirection = null;
  let PendingBoxColor = null;
  let PendingTextColor = null;

  if (previousPendingRate !== null && PendingRate !== previousPendingRate) {
    const change = PendingRate - previousPendingRate;
    PendingSecondaryValue = `${Math.abs(change).toFixed(1)}`; // Display change in value
    if (change > 0) {
      PendingArrowDirection = <ArrowUpwardIcon sx={{ color: "green", fontSize: "20px" }} />;
      PendingBoxColor = "#a8d08d"; // Light green for increasing
      PendingTextColor = "green";
    } else {
      PendingArrowDirection = <ArrowDownwardIcon sx={{ color: "red", fontSize: "20px" }} />;
      PendingBoxColor = "#f8d7da"; // Light red for decreasing
      PendingTextColor = "red";
    }
  }

  // Logic for secondary values and arrows for Inventory Cancelled Rate
  let CancelledSecondaryValue = null;
  let CancelledArrowDirection = null;
  let CancelledBoxColor = null;
  let CancelledTextColor = null;

  if (previousCancelledRate !== null && CancelledRate !== previousCancelledRate) {
    const change = CancelledRate - previousCancelledRate;
    CancelledSecondaryValue = `${Math.abs(change).toFixed(1)}`; // Display change in value
    if (change > 0) {
      CancelledArrowDirection = <ArrowUpwardIcon sx={{ color: "green", fontSize: "20px" }} />;
      CancelledBoxColor = "#a8d08d"; // Light green for increasing
      CancelledTextColor = "green";
    } else {
      CancelledArrowDirection = <ArrowDownwardIcon sx={{ color: "red", fontSize: "20px" }} />;
      CancelledBoxColor = "#f8d7da"; // Light red for decreasing
      CancelledTextColor = "red";
    }
  }

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
  };

  return (
    <Box
      sx={{
        backgroundColor: "white",
        borderRadius: "8px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
        padding: "10px",
        marginBottom: "10px",
        // width:"100%"
      }}
    >
      <Tabs
        value={activeTab}
        onChange={handleTabChange}
        textColor="primary"
        indicatorColor="primary"
        variant="fullWidth" // Ensures tabs stretch across the container
        sx={{
          display: "flex",
          justifyContent: "space-between", // Distribute tabs equally with space in between
          backgroundColor: "#fff", // Background color for the tabs
        }}
      >
        <Tab
          label="Shipped"
          sx={{
            borderRadius: "10px", // Rounded square appearance
            padding: "10px",
            fontWeight: "bold",
            flex: 1, // Ensure even distribution
            backgroundColor: activeTab === 0 ? "#f0f0f0" : "#fff", // Change background on select
            color: activeTab === 0 ? "#fff" : "#384988", // Text color change on select
            "&:hover": {
              backgroundColor: activeTab !== 0 ? "#f0f0f0" : "#f0f0f0", // Hover effect for unselected tab
            },
          }}
        />
        <Tab
          label="Pending"
          sx={{
            borderRadius: "10px", // Rounded square appearance
            padding: "10px",
            fontWeight: "bold",
            flex: 1, // Ensure even distribution
            backgroundColor: activeTab === 1 ? "#f0f0f0" : "#fff", // Change background on select
            color: activeTab === 1 ? "#fff" : "#384988", // Text color change on select
            "&:hover": {
              backgroundColor: activeTab !== 1 ? "#f0f0f0" : "#f0f0f0", // Hover effect for unselected tab
            },
          }}
        />
        <Tab
          label="Cancelled"
          sx={{
            borderRadius: "10px", // Rounded square appearance
            padding: "10px",
            fontWeight: "bold",
            flex: 1, // Ensure even distribution
            backgroundColor: activeTab === 2 ? "#f0f0f0" : "#fff", // Change background on select
            color: activeTab === 2 ? "#fff" : "#384988", // Text color change on select
            "&:hover": {
              backgroundColor: activeTab !== 2 ? "#f0f0f0" : "#f0f0f0", // Hover effect for unselected tab
            },
          }}
        />
      </Tabs>

      {/* Horizontal Line */}
                <Box
                  sx={{
                    height: "1px",
                    backgroundColor: "#ddd",
                    margin: "10px 0",
                  }}
                />

      {/* Content area */}
      <Box sx={{ display: "flex", justifyContent: "space-between", flexWrap: 'nowrap' }}>
        {activeTab === 0 && (
          <>
            <Box sx={{ backgroundColor: "white", borderRadius: "8px", padding: "10px", textAlign: "center", flex: 1 }}>
              <Typography sx={{ color: "#384988", fontWeight: "bolder" }}>Total Shipped Rate</Typography>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Typography variant="h5" sx={{ color: ShippedRateColor, fontWeight: "bold", marginRight: "5px" }}>
                  {ShippedRate}
                </Typography>
                {ShippedSecondaryValue && (
                  <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: ShippedBoxColor,
                    borderRadius: "4px",
                    padding: "5px",
                    color: ShippedTextColor,
                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  }}>
                    <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                      {ShippedSecondaryValue}
                    </Typography>
                    {ShippedArrowDirection}
                  </Box>
                )}
              </Box>
            </Box>
            <Box sx={{ backgroundColor: "white", borderRadius: "8px", padding: "10px", textAlign: "center", flex: 1 }}>
              <Typography sx={{ color: "#384988", fontWeight: "bolder" }}>Category with the Least Shipped Orders</Typography>
              <Typography sx={{ color: "#384988", marginTop: "10px", fontWeight: "bold" }}>RAM</Typography>
            </Box>
            <Box sx={{ backgroundColor: "white", borderRadius: "8px", padding: "10px", textAlign: "center", flex: 1 }}>
              <Typography sx={{ color: "#384988", fontWeight: "bolder" }}>Category with the Most Shipped Orders</Typography>
              <Typography sx={{ color: "#384988", marginTop: "10px", fontWeight: "bold" }}>Storage</Typography>
            </Box>
          </>
        )}

        {activeTab === 1 && (
          <>
            {/* Statistic for Pending Rate */}
            <Box sx={{ backgroundColor: "white", borderRadius: "8px", padding: "10px", textAlign: "center", flex: 1 }}>
              <Typography sx={{ color: "#384988", fontWeight: "bolder" }}>Total Pending Rate</Typography>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Typography variant="h5" sx={{ color: PendingRateColor, fontWeight: "bold", marginRight: "5px" }}>
                  {PendingRate}
                </Typography>
                {PendingSecondaryValue && (
                  <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: PendingBoxColor,
                    borderRadius: "4px",
                    padding: "5px",
                    color: PendingTextColor,
                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  }}>
                    <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                      {PendingSecondaryValue}
                    </Typography>
                    {PendingArrowDirection}
                  </Box>
                )}
              </Box>
            </Box>
            <Box sx={{ backgroundColor: "white", borderRadius: "8px", padding: "10px", textAlign: "center", flex: 1 }}>
              <Typography sx={{ color: "#384988", fontWeight: "bolder" }}>Category with the Least Pending Orders</Typography>
              <Typography sx={{ color: "#384988", marginTop: "10px", fontWeight: "bold" }}>Storage</Typography>
            </Box>
            <Box sx={{ backgroundColor: "white", borderRadius: "8px", padding: "10px", textAlign: "center", flex: 1 }}>
              <Typography sx={{ color: "#384988", fontWeight: "bolder" }}>Category with the Most Pending Orders</Typography>
              <Typography sx={{ color: "#384988", marginTop: "10px", fontWeight: "bold" }}>Motherboard</Typography>
            </Box>
          </>
        )}

        {activeTab === 2 && (
          <>
            {/* Statistic for Cancelled Rate */}
            <Box sx={{ backgroundColor: "white", borderRadius: "8px", padding: "10px", textAlign: "center", flex: 1 }}>
              <Typography sx={{ color: "#384988", fontWeight: "bolder" }}>Total Cancelled Rate</Typography>
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Typography variant="h5" sx={{ color: CancelledRateColor, fontWeight: "bold", marginRight: "5px" }}>
                  {CancelledRate}
                </Typography>
                {CancelledSecondaryValue && (
                  <Box sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: CancelledBoxColor,
                    borderRadius: "4px",
                    padding: "5px",
                    color: CancelledTextColor,
                    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  }}>
                    <Typography variant="body2" sx={{ fontWeight: "bold" }}>
                      {CancelledSecondaryValue}
                    </Typography>
                    {CancelledArrowDirection}
                  </Box>
                )}
              </Box>
            </Box>
            <Box sx={{ backgroundColor: "white", borderRadius: "8px", padding: "10px", textAlign: "center", flex: 1 }}>
              <Typography sx={{ color: "#384988", fontWeight: "bolder" }}>Category with the Least Cancelled Orders</Typography>
              <Typography sx={{ color: "#384988", marginTop: "10px", fontWeight: "bold" }}>CPU</Typography>
            </Box>
            <Box sx={{ backgroundColor: "white", borderRadius: "8px", padding: "10px", textAlign: "center", flex: 1 }}>
              <Typography sx={{ color: "#384988", fontWeight: "bolder" }}>Category with the Most Cancelled Orders</Typography>
              <Typography sx={{ color: "#384988", marginTop: "10px", fontWeight: "bold" }}>Motherboard</Typography>
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
};


// Chart Component
const ProfitChart = ({ dateRange, selectedWarehouse }) => {
  const data = {
    labels: ["CPU", "MotherBoard", "RAM", "Storage", "VideoCard"],
    datasets: [
      {
        label: `Profit from ${dateRange[0]} to ${dateRange[1]} in (${selectedWarehouse})`,
        data: [12000, 15000, 8000, 18000, 10000],
        backgroundColor: "#384988",
        borderColor: "#9CA7FF",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top",
        labels: {
          color: "#384988",
        },
      },
    },
    scales: {
      x: {
        ticks: {
          color: "#384988",
        },
        grid: {
          color: "rgba(0, 0, 0, 0.1)",
        },
        title: {
          display: true,
          text: 'Product Categories', // X-axis title
          color: '#384988',
          font: {
            size: 14,
          },
        },
      },
      y: {
        ticks: {
          color: "#384988",
        },
        grid: {
          color: "rgba(0, 0, 0, 0.1)",
        },title: {
          display: true,
          text: 'Profit ($)', // Y-axis title
          color: '#384988',
          font: {
            size: 14,
          },
        },
      },
    },
  };

  return (
    <Box
      sx={{
        display:"flex",
        flexDirection:"column",
        backgroundColor: "white",
        borderRadius: "8px",
        boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
        padding: "10px",
        // marginBottom: "10px",
        width: "70vh", // Ensuring full width
        height: "54vh", // Ensuring full height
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
        Profit Distribution among Categories
      </Typography>
      <Box
        sx={{
          height: "1px",
          backgroundColor: "#ddd",
          margin: "10px 0",
        }}
      />
        <Bar data={data} options={options} />
    </Box>
  );
};

// Product Details Component
const ProductDetails = ({ dateRange }) => {
  const [filteredData, setFilteredData] = useState([]);
  // const [displayedRows, setDisplayedRows] = useState(products.slice(0, 5)); // Show only the first 5 rows initially
  const [filteredProducts, setFilteredProducts] = useState([]);

  const dummyData = {
    labels: [...Array(60).keys()].map(
      (i) => `202${Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, "0")}`
    ),
    stock: Array(60)
      .fill(0)
      .map(() => Math.floor(Math.random() * 100) + 100),
    predicted: Array(60)
      .fill(0)
      .map(() => Math.floor(Math.random() * 100) + 80),
  };


  const topProducts = [
      { name: "Product A", speed: "3.5 GHz", cores: 8, releaseDate: "2020-01" },
      { name: "Product B", speed: "4.0 GHz", cores: 6, releaseDate: "2021-05" },
      { name: "Product C", speed: "2.8 GHz", cores: 12, releaseDate: "2022-08" },
      { name: "Product D", speed: "3.2 GHz", cores: 10, releaseDate: "2023-03" },
      { name: "Product E", speed: "3.7 GHz", cores: 8, releaseDate: "2024-07" },
    ];
  
    useEffect(() => {
      const [startDate, endDate] = dateRange;
  
      const startIndex = startDate
        ? dummyData.labels.findIndex((label) => label >= startDate.toISOString().slice(0, 7))
        : 0;
      const endIndex = endDate
        ? dummyData.labels.findIndex((label) => label >= endDate.toISOString().slice(0, 7)) + 1
        : dummyData.labels.length;
  
      const chartData = dummyData.labels.slice(startIndex, endIndex).map((label, index) => ({
        label,
        stock: dummyData.stock[startIndex + index],
        predicted: dummyData.predicted[startIndex + index],
      }));
  
      setFilteredData(chartData);
  
      const filtered = topProducts.filter(
        (product) =>
          (!startDate || product.releaseDate >= startDate.toISOString().slice(0, 7)) &&
          (!endDate || product.releaseDate <= endDate.toISOString().slice(0, 7))
      );
  
      setFilteredProducts(filtered);
    }, [dateRange]);

  return (
    // <Box
    //   sx={{
    //     display:"flex",
    //     flexDirection:"column",
    //     backgroundColor: "white",
    //     borderRadius: "8px",
    //     padding: "10px",
    //     boxShadow: "0px 4px 10px rgba(0, 0, 0, 0.1)",
    //     height:"44vh",
    //     // width:"70vh"
    //   }}
    // >
    //   <Typography
    //     variant="h6"
    //     sx={{
    //       color: "#384988",
    //       textAlign: "left",
    //       fontWeight: "bolder",
    //     }}
    //   >
    //     Product Details
    //   </Typography>
    //   <Box
    //     sx={{
    //       height: "1px",
    //       backgroundColor: "#ddd",
    //       margin: "10px 0",
    //     }}
    //   />
    // Top Products Table 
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
                // marginBottom: "20px",
                color: "#384988",
                textAlign: "left",
                fontWeight: "bolder",
              }}
            >
              Top selling Products
            </Typography>
            {/* Horizontal Line */}
            <Box
              sx={{
                height: "1px",
                backgroundColor: "#ddd",
                margin: "10px 0",
              }}
            />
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
                      Speed
                    </TableCell>
                    <TableCell
                      sx={{
                        color: "white",
                        fontWeight: "bold",
                        border: "1px solid #ccc",
                      }}
                    >
                      Cores
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredProducts.map((product, index) => (
                    <TableRow
                      key={index}
                      sx={{
                        "&:nth-of-type(even)": { backgroundColor: "#f5f5f5" },
                        "&:hover": { backgroundColor: "#e0f7fa" },
                      }}
                    >
                      <TableCell sx={{ border: "1px solid #ccc" }}>
                        {product.name}
                      </TableCell>
                      <TableCell sx={{ border: "1px solid #ccc" }}>
                        {product.speed}
                      </TableCell>
                      <TableCell sx={{ border: "1px solid #ccc" }}>
                        {product.cores}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Card>
    // </Box>
  );
};

// Main Dashboard Component
const Dashboard2 = () => {
  const [dateRange, setDateRange] = useState([null, null]); // Define state for date range
  const [selectedWarehouse, setSelectedWarehouse] = useState(""); // Define state for warehouse

  const shipmentData = {
    "Warehouse A": [
      { date: "2025-01-01", shipped: 100, pending: 30, canceled: 5 },
      { date: "2025-01-10", shipped: 90, pending: 20, canceled: 3 },
    ],
    "Warehouse B": [
      { date: "2025-01-03", shipped: 120, pending: 50, canceled: 10 },
      { date: "2025-01-15", shipped: 110, pending: 40, canceled: 7 },
    ],
  }; // Adjusted data structure
  // const currentProducts =
  //   productData[selectedYear]?.[selectedMonth]?.[selectedWarehouse] || [];

  const warehouseOptions = Object.keys(shipmentData).map((warehouse) => ({
    value: warehouse,
    label: warehouse,
  }));

  const filteredData = (shipmentData[selectedWarehouse] || []).filter((entry) => {
    const entryDate = new Date(entry.date);
    return (
      (!dateRange[0] || entryDate >= new Date(dateRange[0])) &&
      (!dateRange[1] || entryDate <= new Date(dateRange[1]))
    );
  });
  return (
    <div style={{ marginLeft: "290px", padding: "10px" }}>
      <Typography variant="h4" align="center" color="#384988" gutterBottom>
        Category Dashboard
      </Typography>
      <Filters
        dateRange={dateRange}
        selectedWarehouse={selectedWarehouse}
        warehouseOptions={warehouseOptions}
        onDateRangeChange={setDateRange}
        onWarehouseChange={setSelectedWarehouse}
      />
      <TabbedContainer />
      <Box sx={{ display: 'flex', gap: 1 ,flexDirection:"row"}}>
    <ProfitChart
      // selectedYear={selectedYear}
      // selectedMonth={selectedMonth}
      dateRange={dateRange}
      selectedWarehouse={selectedWarehouse}
    />
    <ProductDetails dateRange={dateRange} />
  </Box>
    </div>
  );
};

export default Dashboard2;
