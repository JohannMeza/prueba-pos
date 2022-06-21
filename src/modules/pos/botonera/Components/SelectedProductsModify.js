import React, { useEffect, useState } from "react";
import clsx from "clsx";
import { useHistory } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import { makeStyles } from "@material-ui/core/styles";

const useStyles = makeStyles({
  container: {
    width: "95%",
    height: 53,
    margin: "auto",
    borderBottom: "1px solid black",
    display: "flex",
    marginBottom: "20px",
  },
  routeProduct: {
    width: "166.06px",
    height: "53.06px",
    textAlign: "center",
  },
  routeActive: {
    borderBottom: "3px solid #070942",
  },
  text: {
    fontWeight: "700",
    color: "#827C7C",
    fontSize: "24px",
    marginTop: "10px",
  },
  textActive: {
    color: "#070942",
  },
});

const SelectedProductsModify = () => {
  const classes = useStyles();
  const { push } = useHistory();
  const [selectedView, setSelectedView] = useState(false);
  let pathName = window.location.pathname;

  const viewProducts = () => {
    push(`/pos/botonera/botonera-admin`);
  };

  const viewModify = () => {
    push(`/pos/botonera/botonera-admin/modify`);
  };

  useEffect(() => {
    if (pathName === "/pos/botonera/botonera-admin") setSelectedView(false);

    if (pathName === "/pos/botonera/botonera-admin/modify")
      setSelectedView(true);
  }, [pathName]);

  return (
    <>
      <Box className={classes.container}>
        <div
          className={clsx(classes.routeProduct, {
            [classes.routeActive]: !selectedView,
          })}
          onClick={viewProducts}
        >
          <Typography
            className={clsx(classes.text, {
              [classes.textActive]: !selectedView,
            })}
          >
            PRODUCTOS
          </Typography>
        </div>
        <div
          className={clsx(classes.routeProduct, {
            [classes.routeActive]: selectedView,
          })}
          style={{ width: "213.06px", marginLeft: "51.92px" }}
          onClick={viewModify}
        >
          <Typography
            className={clsx(classes.text, {
              [classes.textActive]: selectedView,
            })}
          >
            MODIFICADORES
          </Typography>
        </div>
      </Box>
    </>
  );
};

export default SelectedProductsModify;
