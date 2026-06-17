import type { FC } from "react"
import { Button, AppBar, Box, Toolbar, Typography, IconButton } from '@mui/material'
import MenuIcon from "@mui/icons-material/Menu"

type NavBarProps = {

}

const NavBar: FC<NavBarProps> = () => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <IconButton
            size="large"
            edge="start"
            color="inherit"
            aria-label="menu"
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            News
          </Typography>
          <Button color="inherit">Login</Button>
        </Toolbar>
      </AppBar>
    </Box>
  )
}

export default NavBar;