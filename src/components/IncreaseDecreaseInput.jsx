import React from "react";
import { MdDelete } from "react-icons/md";
import { FiPlus, FiMinus } from "react-icons/fi";
import { Button, ButtonGroup } from "@mui/material";

export default function IncreaseDecreaseInput({quantity, removeProduct, handleQuantity}) {
    return (
        <ButtonGroup 
            variant="text" 
            aria-label="Basic button group" 
            className="justify-center"
            sx={{
                '& .MuiButton-root': {
                    color: 'var(--text-primary)',
                    borderColor: 'var(--border-color)',
                    '&:hover': {
                        backgroundColor: 'var(--background-color)',
                        borderColor: 'var(--accent-color)'
                    }
                }
            }}
        >
            {
                quantity === 1 ?
                    <Button
                        startIcon={<MdDelete className="ml-2" />}
                        onClick={removeProduct}
                        sx={{ color: '#ef4444' }}
                    >
                    </Button>
                    :
                    <Button
                        startIcon={<FiMinus className="ml-2" />}
                        onClick={() => handleQuantity(false)}
                    >
                    </Button>
            }

            <Button 
                disabled={true}
                sx={{ 
                    color: 'var(--text-primary) !important',
                    backgroundColor: 'var(--surface-color)',
                    fontWeight: 'bold'
                }}
            >
                {quantity}
            </Button>
            <Button
                startIcon={<FiPlus className="ml-2" />}
                onClick={() => handleQuantity(true)}
            >
            </Button>
        </ButtonGroup>
    )
}