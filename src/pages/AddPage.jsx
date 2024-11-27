import Box from "@mui/material/Box";
import CenteredColumn from "src/components/CenteredColumn.jsx";
import TextField from "@mui/material/TextField";
import SaveButton from "src/components/SaveButton.jsx";


function AddPage() {
    return (
        <CenteredColumn>
            <TextField 
                style={{width: "20ch", marginBottom: "2vh"}}
                label="Quetion Id" variant="outlined" 
            />
            <TextField 
                style={{width: "20ch", marginBottom: "2vh"}}
                label="Times Reviewed" variant="outlined" 
            />
            <SaveButton
                // onClick={}
            >
                Next
            </SaveButton>

        </CenteredColumn>
    );
}

export default AddPage;
