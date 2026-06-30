import Box from "@mui/material/Box";

function GridFooter() {
  return (
    <Box
      sx={{
        height: 40,
        borderTop: 1,
        borderColor: "divider",
        display: "flex",
        alignItems: "center",
        px: 2,
        bgcolor: "background.paper",
      }}
    >
      Footer
    </Box>
  );
}

export default GridFooter;