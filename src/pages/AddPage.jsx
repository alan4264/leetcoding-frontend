import Box from "@mui/material/Box";
import CenteredColumn from "src/components/CenteredColumn.jsx";
import TextField from "@mui/material/TextField";
import SaveButton from "src/components/SaveButton.jsx";


function AddPage() {
    return (
        <CenteredColumn>
            <TextField 
                style={{width: "20ch", marginBottom: "2vh"}}
                label="Quetion id" variant="outlined" autoComplete="false"
            />
            <TextField 
                style={{width: "20ch", marginBottom: "2vh"}}
                label="Times reviewed" variant="outlined" autoComplete="false"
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
