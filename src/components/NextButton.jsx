import Button from "@mui/material/Button";

function NextButton(props) {
    return (
        <Button 
            variant="contained"
            style={{ textTransform: "none" }}
            {...props}
        >
            {props.children}
        </Button>
    );
}

export default NextButton;
