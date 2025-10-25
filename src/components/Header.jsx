import React from "react";
import logo from "../images/main-logo.png";
import '../css/Header.css';
import TextField from '@mui/material/TextField';
import { BsBasket3 } from "react-icons/bs";
import { MdOutlineWbSunny } from "react-icons/md";
import { FaMoon } from "react-icons/fa";
import { HiOutlineMenu } from "react-icons/hi";
import { IoSearch } from "react-icons/io5";
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleDrawer } from "../redux/slices/productSlice";
import Cart from "./Cart";

export default function Header({ className }) {
    const [isNightMode, setIsNightMode] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [anchorEl, setAnchorEl] = useState(null);
    const [searchValue, setSearchValue] = useState('');
    const dispatch = useDispatch();
    const { selectedProduct, drawerOpen } = useSelector((store) => store.product);
    
    const totalItems = selectedProduct?.length;

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile);
        
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        // Apply theme to document
        document.documentElement.setAttribute('data-theme', isNightMode ? 'dark' : 'light');
    }, [isNightMode]);

    const handleToggleCart = () => {
        dispatch(toggleDrawer());
    };

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const handleSearch = () => {
        if (searchValue.trim()) {
            console.log('Searching for:', searchValue);
            
            handleMenuClose();
        }
    };

    return (
        <>
        <div className={`${className} w-full header-container ${isMobile ? 'px-4' : 'px-25'} py-2`}>
            <a href="/" className="flex items-center gap-2">
                <img 
                src={logo} alt="" 
                className="logo" 
                style={{ filter: isNightMode ? 'invert(1)' : 'none' }}
                />
                <p>SharpStore</p>
            </a>

            <div className={`${className} gap-2 items-center`}>
                <Tooltip title="Sepet">
                    <IconButton 
                        onClick={handleToggleCart}
                        sx={{ color: 'var(--text-primary)' }}
                    >
                        <Badge badgeContent={totalItems} color="primary">
                            <BsBasket3 className="text-lg" />
                        </Badge>
                    </IconButton>
                </Tooltip>

                {isMobile ? (
                    <Tooltip title="Menu">
                        <IconButton 
                            onClick={handleMenuOpen}
                            sx={{ color: 'var(--text-primary)' }}
                        >
                            <HiOutlineMenu className="text-xl" />
                        </IconButton>
                    </Tooltip>
                ) : (
                    <TextField 
                        id="search" 
                        label="Search" 
                        type="search" 
                        variant="outlined" 
                        className="w-64" 
                        size="small"
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                                handleSearch();
                            }
                        }}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                backgroundColor: 'var(--surface-color)',
                                color: 'var(--text-primary)',
                                '& fieldset': {
                                    borderColor: 'var(--border-color)',
                                },
                                '&:hover fieldset': {
                                    borderColor: 'var(--accent-color)',
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: 'var(--accent-color)',
                                },
                            },
                            '& .MuiInputLabel-root': {
                                color: 'var(--text-secondary)',
                                '&.Mui-focused': {
                                    color: 'var(--accent-color)',
                                },
                            },
                        }}
                    />
                )}

                <Tooltip title={isNightMode ? "Day Mode" : "Night Mode"}>
                    <IconButton 
                        onClick={() => setIsNightMode(prev => !prev)}
                        sx={{ color: 'var(--text-primary)' }}
                    >
                        {isNightMode ? (
                            <MdOutlineWbSunny className="text-xl" />
                        ) : (
                            <FaMoon className="text-xl" />
                        )}
                    </IconButton>
                </Tooltip>
            </div>
        </div>

        {/* Mobile Menu */}
        <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'right',
            }}
            transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
            }}
        >
            <MenuItem sx={{ p: 1, minWidth: 300 }}>
                <div className="flex items-center gap-2 w-full">
                    <TextField 
                        id="mobile-search" 
                        label="Search" 
                        type="search" 
                        variant="outlined" 
                        size="small" 
                        fullWidth
                        value={searchValue}
                        onChange={(e) => setSearchValue(e.target.value)}
                        onKeyPress={(e) => {
                            if (e.key === 'Enter') {
                                handleSearch();
                            }
                        }}
                        sx={{
                            '& .MuiOutlinedInput-root': {
                                backgroundColor: 'var(--surface-color)',
                                color: 'var(--text-primary)',
                                '& fieldset': {
                                    borderColor: 'var(--border-color)',
                                },
                                '&:hover fieldset': {
                                    borderColor: 'var(--accent-color)',
                                },
                                '&.Mui-focused fieldset': {
                                    borderColor: 'var(--accent-color)',
                                },
                            },
                            '& .MuiInputLabel-root': {
                                color: 'var(--text-secondary)',
                                '&.Mui-focused': {
                                    color: 'var(--accent-color)',
                                },
                            },
                        }}
                    />
                    <Tooltip title="Search">
                        <IconButton 
                            onClick={handleSearch}
                            disabled={!searchValue.trim()}
                            sx={{ 
                                color: 'var(--accent-color)',
                                '&:disabled': {
                                    color: 'var(--text-secondary)'
                                }
                            }}
                        >
                            <IoSearch />
                        </IconButton>
                    </Tooltip>
                </div>
            </MenuItem>
        </Menu>

        <Cart open={drawerOpen} onClose={handleToggleCart}/>
        </>
    )
}