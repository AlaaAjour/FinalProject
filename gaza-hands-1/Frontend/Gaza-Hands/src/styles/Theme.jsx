const { green } = require("@mui/material/colors");
const getDesignTokens = (mode) => ({
    palette: {
        // @ts-ignore
        mode,
        ...(mode === "light"
          ? {
              // palette values for Light mode
              // aya: {
              //   main: "#06542C",
              // },
          
            }
          : {
              // palette values for dark mode
              // aya: {
              //   main: green[500],
              // },
            
            }),
      },
});
export default getDesignTokens;