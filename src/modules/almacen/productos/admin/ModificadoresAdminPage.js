import React, { useState, useContext, useCallback } from "react";
import { Context } from "../../../../framework/layout/ContainerLayout";
import { Stack, Paper, Grid } from "@mui/material";
import Controls from "../../../../framework/components/Controls";
import { LoadUtil } from "../../../../framework/util/LoadUtil";
import { ICON } from "../../../../framework/components/form/icons/Icons";
import { EnvConstants } from "../../../../EnvConstants";
import { useForm } from "../../../../hooks/useForm";

import ModificadoresTable from "./ModificadoresTable";
import ModificadoresDetailPage from "../detail/ModificadoresDetailPage";
import ModificadoresSearch from "./ModificadoresSearch";

let initialValuesPagination = {
  rowsPerPage: 10,
  page: 0,
  total: 0,
}

let initialValues = {
  NOMBRE_MODIFI: "",
  ESTADO: "1",
}

export default function ModificadoresAdminPage() {
  const {setLoader} = useContext(Context);
  const [isType, setIsType] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [list, setList] = useState([]);
  const [pagination, setPagination] = useState(initialValuesPagination);
  const [isUpdate, isSetUpdate] = useState(null);
  const [form, handleInputChange, reset] = useForm(initialValues);

  const searchModificadores = useCallback((form, page, rowsPerPage) => {
    setLoader(true);
    LoadUtil.loadByQueryId({
      url: EnvConstants.GET_FW_FORM_URL_LIST_BASE(),
      queryId: 248,
      IsPaginated: true,
      StartRow: rowsPerPage,
      EndRow: page,
      params: {...form},
      fnOk: (resp) => {
        setList(resp.dataList);
        setPagination({total: resp.total, page, rowsPerPage})
        setLoader(false);
      },
    });
  }, [setLoader]);

  const newModificador = () => {
    setIsType("new");
    isSetUpdate(null)
    setOpenModal(true);
  };

  return (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>
          <ModificadoresSearch
            form={form}
            handleInputChange={handleInputChange}
            reset={reset}
            pagination={pagination}
            searchModificadores={searchModificadores}
          />
        </Paper>

        <br />

        <Paper sx={{ p: 2, display: "flex", flexDirection: "column" }}>
          <React.Fragment>
            <Stack
              spacing={2}
              direction="row"
              justifyContent="right"
              alignItems="right"
            >
              <Controls.ButtonComponent
                title="DESCARGAR"
                className={"button-secondary"}
                icon={ICON.FILE_DOWNLOAD}
              />
              <Controls.ButtonComponent
                title="NUEVO"
                className="button-blue"
                icon={ICON.ADD}
                onClick={newModificador}
              />
            </Stack>

            <ModificadoresTable
              title="Lista de Productos"
              data={list}
              setIsType={setIsType}
              setOpenModal={setOpenModal}
              isSetUpdate={isSetUpdate}
              searchModificadores={searchModificadores}
              pagination={pagination}
              setPagination={setPagination}
              form={form}
              />
            {openModal && (
              <ModificadoresDetailPage
                isType={isType}
                openModal={openModal}
                setOpenModal={ setOpenModal}
                isUpdate={isUpdate}
                searchModificadores={searchModificadores}
                form={form}
                pagination={pagination}
              />
            )}
          </React.Fragment>
        </Paper>
      </Grid>
    </Grid>
  );
}
