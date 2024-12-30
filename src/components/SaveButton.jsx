import Button from "@mui/material/Button";

function SaveButton(props) {
    return (
        <Button 
            id="saveButton"
            variant="contained"
            style={{ textTransform: "none" }}
            {...props}
        >
            {props.children}
        </Button>
    );

}

export default SaveButton;
