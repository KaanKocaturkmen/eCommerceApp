import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";

export default function CustomRating({ rate = 0 }) {
  return (
    <div className="place-items-center mb-3">
      <Box 
        className="flex gap-1" 
        sx={{
          '& .MuiRating-icon': {
            color: 'var(--accent-color)',
          },
          '& .MuiRating-iconEmpty': {
            color: 'var(--border-color)',
          },
          '& .MuiRating-iconFilled': {
            color: 'var(--accent-color)',
          },
          '& .MuiRating-iconHover': {
            color: 'var(--accent-hover)',
          }
        }}
      >
        <Rating
          name="customized-icons"
          value={rate}
          precision={0.5}
          readOnly
        />
      </Box>
    </div>
  );
}
