import React from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle, Typography, IconButton} from '@mui/material';
import NotListedLocationIcon from '@material-ui/icons/NotListedLocation';
import { makeStyles } from '@mui/styles';
// import { ICON } from '../icons/Icons';
import { ButtonComponent } from '../../../../framework/components/form/button/ButtonComponent';
import { ICON } from '../../../../framework/components/form/icons/Icons';

const useStyles = makeStyles({
    dialogTitle: {
        textAlign: 'center'
    },
    dialogContent: {
        textAlign: 'center'
    },
    dialogAction: {
        justifyContent: 'center'
    },
    titleIcon: {
        // backgroundColor: theme.palette.secondary.light,
        color: "#ffa500",
        '&:hover': {
            // backgroundColor: theme.palette.secondary.light,
            cursor: 'default'
        },
        '& .MuiSvgIcon-root': {
            fontSize: '4rem',
        }
    },
 });

export default function ConfirmComponent(props) {

    const { confirmDialog, setConfirmDialog } = props;
    const clases = useStyles();

    return (
        <Dialog open={confirmDialog.isOpen}>
            <DialogTitle className={clases.dialogTitle}>
                <IconButton disableRipple className={clases.titleIcon}>
                    <NotListedLocationIcon />
                </IconButton>
            </DialogTitle>
            <DialogContent className={clases.dialogContent}>
                <Typography variant="h6">
                    {confirmDialog.title}
                </Typography>
                <Typography variant="subtitle2">
                    {confirmDialog.subTitle || ''}
                </Typography>
            </DialogContent>
            <DialogActions className={clases.dialogAction}>
                    <ButtonComponent
                        title="Sí"
                        className={"button-blue"}
                        icon={ICON.CHECK}
                        onClick={() => {
                            confirmDialog.onConfirm();
                            setConfirmDialog({ ...confirmDialog, isOpen: false })
                        }} />
                    <ButtonComponent
                        title="No"
                        className={"button-danger"}
                        icon={ICON.CLOSE}
                        onClick={() => {
                            confirmDialog.noConfirm();
                            setConfirmDialog({ ...confirmDialog, isOpen: false })
                        }} />
            </DialogActions>
        </Dialog>
    )
}