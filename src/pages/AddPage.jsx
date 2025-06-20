import CenteredColumn from "src/components/CenteredColumn.jsx";
import TextField from "@mui/material/TextField";
import NextButton from "src/components/NextButton.jsx";
import { useState, useEffect } from "react";
import { useReviewTodayMutation } from "src/features/question/questionApi";


const emptyForm = {
    "id": "",
    "timesReviewed": "1"
};

function AddPage() {
    const [formValue, setFormValue] = useState(emptyForm);
    const [reviewToday, reviewTodayStatus] = useReviewTodayMutation();
    useEffect(clearFormIfSuccess, [reviewTodayStatus]);

    function textFieldOnChange(event) {
        const { name, value } = event.target;
        setFormValue((oldValue) => (
            {
                ...oldValue,
                [name]: value
            }
        ));
    }

    async function buttonOnClick(event) {
        await reviewToday(formValue).unwrap();
    }
    
    function clearFormIfSuccess() {
        if (reviewTodayStatus.isSuccess == true) {
            setFormValue((oldValue) =>
                emptyForm
            );
        }
    }

    return (
        <CenteredColumn>
            <TextField
                name="id"
                value={formValue.id}
                onChange={textFieldOnChange}
                label="Quetion id"
                variant="outlined"
                autoComplete="off"
                style={{ width: "20ch", marginBottom: "2vh" }}
            >
            </TextField>
            <TextField
                name="timesReviewed"
                value={formValue.timesReviewed}
                onChange={textFieldOnChange}
                label="Times reviewed"
                variant="outlined"
                autoComplete="off"
                style={{ width: "20ch", marginBottom: "2vh" }}
            >
            </TextField>
            <NextButton
                onClick={buttonOnClick}
            >
                Next
            </NextButton>
        </CenteredColumn>
    );
}

export default AddPage;
