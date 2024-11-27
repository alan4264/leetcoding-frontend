import Button from "@mui/material/Button";

function SaveButton(props) {
    return (
        <Button 
            id="button"
            variant="contained"
            style={{ textTransform: "none" }}
            {...props}
        >
            {props.children}
        </Button>
    );

}

export default SaveButton;
