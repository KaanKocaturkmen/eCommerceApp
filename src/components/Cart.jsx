import { HiOutlineXMark } from "react-icons/hi2";
import {
    Stack,
    Alert,
    IconButton,
    Drawer,
    Divider,
    Typography,
    Box,
} from "@mui/material";
import { useSelector } from "react-redux";
import ProductInBasket from "./ProductInBasket.jsx";
import { generateNumber } from "../utils/numUtils";

export default function Cart({ open, onClose }) {
    const { selectedProduct, total } = useSelector((store) => store.product);

    return (
        <Drawer
            anchor="right"
            open={open}
            onClose={onClose}
            PaperProps={{
                sx: {
                    width: { xs: '100%', sm: '400px' },
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    backgroundColor: 'var(--surface-color)',
                    color: 'var(--text-primary)',
                    borderLeft: '1px solid var(--border-color)'
                }
            }}
        >
            {/* Header */}
            <Box 
                className="flex items-center justify-between p-4"
                sx={{ borderBottom: '1px solid var(--border-color)' }}
            >
                <Typography variant="h6" className="font-semibold">
                    Basket
                </Typography>
                <IconButton onClick={onClose}>
                    <HiOutlineXMark className="text-2xl" />
                </IconButton>
            </Box>

            {/* Main content */}
            <Stack
                spacing={2}
                className="flex-1 overflow-y-auto p-4"
            >
                {selectedProduct.length === 0 ? (
                    <Alert severity="info">Basket is empty...</Alert>
                ) : (
                    selectedProduct.map((item) => (
                        <ProductInBasket key={item.id} {...item} />
                    ))
                )}
            </Stack>

            {/* Footer */}
            <Box 
                className="p-6"
                sx={{ borderTop: '1px solid var(--border-color)' }}
            >
                <Stack
                    direction="row"
                    justifyContent="space-between"
                    alignItems="center"
                    divider={<Divider flexItem orientation="horizontal" />}
                >
                    <Typography variant="h6" className="font-semibold">
                        Total:
                    </Typography>
                    <Typography variant="h5" className="font-bold text-green-600">
                        {generateNumber(total)}$
                    </Typography>
                </Stack>
            </Box>
        </Drawer>
    );
}
