import { Stack, Box, Paper, Typography, IconButton } from "@mui/material";
import Rating from "./Rating";
import { GeneratePrice } from "./Product";
import { useDispatch } from "react-redux";
import {
    decreaseQuantity,
    increaseQuantity,
    removeProductFromBasket,
} from "../redux/slices/productSlice";
import IncreaseDecreaseInput from "./IncreaseDecreaseInput";
import { HiOutlineTrash } from "react-icons/hi2";

export default function ProductInBasket({ id, image, price, quantity, rate, title }) {
    const dispatch = useDispatch();

    const handleQuantity = (isIncrement = true) => {
        isIncrement
            ? dispatch(increaseQuantity({ id }))
            : dispatch(decreaseQuantity({ id }));
    };

    const removeProduct = () => {
        dispatch(removeProductFromBasket({ id }));
    };

    return (
        <Paper
            elevation={3}
            className="p-4 sm:p-5 transition-all duration-200 hover:shadow-lg rounded-2xl"
            sx={{
                backgroundColor: 'var(--surface-color)',
                border: '1px solid var(--border-color)',
                boxShadow: '0 2px 8px var(--shadow-color)',
                color: 'var(--text-primary)'
            }}
        >
            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                alignItems="center"
                justifyContent="space-between"
            >
                {/* Product Image */}
                <Box
                    className="flex-shrink-0 rounded-xl flex items-center justify-center"
                    sx={{
                        width: { xs: "100%", sm: 120 },
                        height: { xs: 160, sm: 140 },
                        backgroundColor: 'var(--background-color)',
                        border: '1px solid var(--border-color)'
                    }}
                >
                    <img
                        src={image}
                        alt={title}
                        className="object-contain max-h-full max-w-full"
                    />
                </Box>

                {/* Product Info */}
                <Stack
                    spacing={1}
                    className="flex-1 w-full"
                    alignItems={{ xs: "center", sm: "flex-start" }}
                >
                    <Typography
                        variant="subtitle1"
                        className="font-semibold text-center sm:text-left leading-snug"
                        sx={{ color: 'var(--text-primary)' }}
                    >
                        {title.length > 40 ? `${title.slice(0, 40)}...` : title}
                    </Typography>

                    <Rating rate={rate} />

                    <Box 
                        className="text-lg font-semibold text-center sm:text-left"
                        sx={{ color: 'var(--accent-color)' }}
                    >
                        {GeneratePrice(price, rate, id, true)}
                    </Box>

                    {/* Quantity Controls */}
                    <IncreaseDecreaseInput
                        quantity={quantity}
                        removeProduct={removeProduct}
                        handleQuantity={handleQuantity}
                    />
                </Stack>

                {/* Remove Button */}
                <IconButton
                    onClick={removeProduct}
                    className="hidden sm:flex transition-colors"
                    sx={{ 
                        color: 'var(--text-secondary)',
                        '&:hover': { color: '#ef4444' }
                    }}
                >
                    <HiOutlineTrash className="text-xl" />
                </IconButton>
            </Stack>
        </Paper>
    );
}
