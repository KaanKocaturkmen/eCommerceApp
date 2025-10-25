import { Box, Stack, Button, Divider } from '@mui/material';
import Rating from './Rating'
import { FaShoppingCart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { addProductToBasket, increaseQuantity, removeProductFromBasket, decreaseQuantity } from "../redux/slices/productSlice";
import IncreaseDecreaseInput from './IncreaseDecreaseInput';
import { generateNumber } from '../utils/numUtils'

export const GeneratePrice = (priceData, rate, id, isBasketProduct = false) => {
    const { selectedProduct } = useSelector((store) => store.product);
    const basePrice = selectedProduct?.find(item => item.id === id)?.defaultPrice || priceData;

    if (rate > 4) {
        const discountedPrice = generateNumber(priceData * 0.15);
        return (
            <div className="flex items-center gap-2">
                <span 
                    className="line-through text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                >
                    {basePrice}$
                </span>
                <p 
                    className="font-semibold"
                    style={{ color: 'var(--accent-color)' }}
                >
                    {isBasketProduct ? priceData : discountedPrice}$
                </p>
            </div>
        )
    } else {
        return (
            <p 
                className="font-semibold"
                style={{ color: 'var(--accent-color)' }}
            >
                {priceData}$
            </p>
        )
    }
}

export default function Product({ props }) {
    const { id, title, image, price, category, rating: { rate } } = props;
    const dispatch = useDispatch();
    const { selectedProduct } = useSelector((store) => store.product);

    const handleQuantity = (isIncrement = true) => {
        isIncrement ? dispatch(increaseQuantity({ id })) : dispatch(decreaseQuantity({ id }))
    }

    const removeProduct = () => {
        dispatch(removeProductFromBasket({ id }));
    }

    const handleAddToBasket = () => {
        const updatedPrice = rate > 4 ? generateNumber(price * 0.15) : price;
        dispatch(addProductToBasket({
            id,
            title,
            price: updatedPrice,
            defaultPrice: price,
            image,
            rate
        }));
    };
    let quantity = selectedProduct?.find(item => item.id === id)?.quantity || 0;
    return (
        <>
            <Stack
                spacing={1}
                className="p-4 shadow-lg rounded-xl w-full place-items-center justify-between h-96 overflow-hidden"
                sx={{
                    backgroundColor: 'var(--surface-color)',
                    border: '1px solid var(--border-color)',
                    boxShadow: '0 4px 6px var(--shadow-color)',
                    color: 'var(--text-primary)'
                }}
                divider={<Divider orientation="horizontal" flexItem />}>

                <Stack
                    spacing={2}
                    category={category}
                    className="place-items-center flex-1 overflow-hidden">
                    <Box
                        sx={{ 
                            width: 140, 
                            height: 120,
                            backgroundColor: 'var(--background-color)',
                            border: '1px solid var(--border-color)'
                        }}
                        className="content-center place-items-center p-5 rounded-lg">
                        <img
                            src={image}
                            alt={title}
                            className="max-h-full max-w-full object-contain" />
                    </Box>
                    <div className="text-center overflow-hidden">
                        <Rating rate={rate} />
                        <h4 
                            className="text-center text-sm line-clamp-2"
                            style={{ color: 'var(--text-primary)' }}
                        >
                            {title}
                        </h4>
                        <div className="text-center flex justify-center">
                            {GeneratePrice(price, rate, id)}
                        </div>
                    </div>
                </Stack>
                <Box>
                    {
                        quantity === 0 ? (
                            <Button
                                variant="outlined"
                                startIcon={<FaShoppingCart />}
                                onClick={handleAddToBasket}
                                sx={{
                                    color: 'var(--accent-color)',
                                    borderColor: 'var(--accent-color)',
                                    '&:hover': {
                                        backgroundColor: 'var(--accent-color)',
                                        color: 'white',
                                        borderColor: 'var(--accent-color)'
                                    }
                                }}
                            >
                                Add item
                            </Button>
                        ) : (
                            <IncreaseDecreaseInput
                                quantity={quantity}
                                handleQuantity={handleQuantity}
                                removeProduct={removeProduct}
                            />
                        )
                    }
                </Box>
            </Stack>
        </>
    )
}