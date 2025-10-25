import React from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllProducts } from "../redux/slices/productSlice";
import Product from "./Product";
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';

export default function ProductList() {
    const dispatch = useDispatch();
    const { products } = useSelector((store) => store.product);

    useEffect(() => {
        dispatch(getAllProducts())
    }, []);

    return (
        <Box sx={{ mt: 10, mx: "auto", px: 1, maxWidth: 1400 }}>
            <Grid container spacing={2} justifyContent="center">
                {products && products.map((data) => (
                    <Grid item size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={data.id}>
                        <Product props={data} />
                    </Grid>
                ))}
            </Grid>
        </Box>
    )
}