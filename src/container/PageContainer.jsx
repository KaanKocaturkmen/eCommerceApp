import React from "react";
import Container from '@mui/material/Container';

function PageContainer({children}) {
    return (
        <div className="w-full">
            <Container maxWidth={false} className="pb-10 px-2">
                {children}
            </Container>
        </div>
    )
}

export default PageContainer