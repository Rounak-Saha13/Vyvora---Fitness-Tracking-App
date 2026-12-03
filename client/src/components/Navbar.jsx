import React, { useState } from "react";
import styled from "styled-components";
import LogoImg from "../utils/Images/Logo.png";
import { Link as LinkR, NavLink, useNavigate } from "react-router-dom";
import {
  ArrowDropDownRounded,
  CloseRounded,
  LogoutRounded,
  MenuRounded,
  PersonOutlineRounded,
} from "@mui/icons-material";
import {
  Avatar,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  IconButton,
  ListItemIcon,
  ListItemText,
  Menu,
  MenuItem,
} from "@mui/material";
import { useDispatch } from "react-redux";
import { logout } from "../redux/reducers/userSlice";

const Nav = styled.div`
  background-color: ${({ theme }) => theme.bg};
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  position: sticky;
  top: 0;
  z-index: 10;
  color: white;
  border-bottom: 1px solid ${({ theme }) => theme.text_secondary + 20};
`;
const NavContainer = styled.div`
  width: 100%;
  max-width: 1400px;
  padding: 0 24px;
  display: flex;
  gap: 14px;
  align-items: center;
  justify-content: space-between;
  font-size: 1rem;
`;
const NavLogo = styled(LinkR)`
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 0 6px;
  font-weight: 600;
  font-size: 18px;
  text-decoration: none;
  color: ${({ theme }) => theme.black};
`;
const Logo = styled.img`
  height: 42px;
`;
const Mobileicon = styled.div`
  color: ${({ theme }) => theme.text_primary};
  display: none;
  @media screen and (max-width: 768px) {
    display: flex;
    align-items: center;
  }
`;

const NavItems = styled.ul`
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 32px;
  padding: 0 6px;
  list-style: none;

  @media screen and (max-width: 768px) {
    display: none;
  }
`;
const Navlink = styled(NavLink)`
  display: flex;
  align-items: center;
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  cursor: pointer;
  transition: all 1s slide-in;
  text-decoration: none;
  &:hover {
    color: ${({ theme }) => theme.primary};
  }
  &.active {
    color: ${({ theme }) => theme.primary};
    border-bottom: 1.8px solid ${({ theme }) => theme.primary};
  }
`;

const UserContainer = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  align-items: center;
  padding: 0 6px;
  color: ${({ theme }) => theme.primary};
`;
const AvatarTrigger = styled(IconButton)`
  && {
    display: flex;
    gap: 2px;
    padding: 3px;
    border: 1px solid ${({ theme }) => theme.text_secondary + "30"};
    border-radius: 999px;
    color: ${({ theme }) => theme.text_secondary};

    &:hover {
      background: ${({ theme }) => theme.primary + "10"};
      border-color: ${({ theme }) => theme.primary + "55"};
    }
  }
`;
const TextButton = styled.div`
  text-align: end;
  color: ${({ theme }) => theme.secondary};
  cursor: pointer;
  font-size: 16px;
  transition: all 0.3s ease;
  font-weight: 600;
  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;

const MobileMenu = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 16px;
  padding: 0 6px;
  list-style: none;
  width: 90%;
  padding: 12px 40px 24px 40px;
  background: ${({ theme }) => theme.bg};
  position: absolute;
  top: 80px;
  right: 0;
  transition: all 0.6s ease-in-out;
  transform: ${({ isOpen }) =>
    isOpen ? "translateY(0)" : "translateY(-100%)"};
  border-radius: 0 0 20px 20px;
  box-shadow: 0 0 10px 0 rgba(0, 0, 0, 0.2);
  opacity: ${({ isOpen }) => (isOpen ? "100%" : "0")};
  z-index: ${({ isOpen }) => (isOpen ? "1000" : "-1000")};
`;

const getInitials = (name) => {
  const nameParts = (name || "").trim().split(/\s+/).filter(Boolean);
  if (nameParts.length === 0) return "?";
  if (nameParts.length === 1) return nameParts[0].slice(0, 2).toUpperCase();
  return `${nameParts[0][0]}${nameParts[nameParts.length - 1][0]}`.toUpperCase();
};

const getAvatarColor = (initials) => {
  const hash = initials
    .split("")
    .reduce((value, character) => value * 31 + character.charCodeAt(0), 0);
  return `hsl(${hash % 360}, 65%, 38%)`;
};

const Navbar = ({ currentUser }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isOpen, setisOpen] = useState(false);
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);
  const [profileMenuAnchor, setProfileMenuAnchor] = useState(null);
  const initials = getInitials(currentUser?.name);

  const handleLogout = () => {
    setLogoutDialogOpen(false);
    dispatch(logout());
    navigate("/", { replace: true });
  };

  return (
    <Nav>
      <NavContainer>
        <Mobileicon onClick={() => setisOpen(!isOpen)}>
          <MenuRounded sx={{ color: "inherit" }} />
        </Mobileicon>
        <NavLogo to="/">
          <Logo src={LogoImg} />
          Vyvora
        </NavLogo>

        <MobileMenu isOpen={isOpen}>
          <Navlink to="/">Dashboard</Navlink>
          <Navlink to="/workouts">Workouts</Navlink>
          <Navlink to="/tutorials">Tutorials</Navlink>
          <Navlink to="/aboutus">About Us</Navlink>
        </MobileMenu>

        <NavItems>
          <Navlink to="/">Dashboard</Navlink>
          <Navlink to="/workouts">Workouts</Navlink>
          <Navlink to="/tutorials">Tutorials</Navlink>
          
          <Navlink to="/aboutus">About Us</Navlink>
        </NavItems>

        <UserContainer>
          <AvatarTrigger
            aria-label="Open profile menu"
            aria-haspopup="menu"
            aria-expanded={Boolean(profileMenuAnchor)}
            onClick={(event) => setProfileMenuAnchor(event.currentTarget)}
          >
            <Avatar
              src={currentUser?.img}
              alt={currentUser?.name || "User profile"}
              sx={{
                width: 38,
                height: 38,
                bgcolor: getAvatarColor(initials),
                color: "#fff",
                fontWeight: 700,
              }}
            >
              {initials}
            </Avatar>
            <ArrowDropDownRounded />
          </AvatarTrigger>
          <TextButton onClick={() => setLogoutDialogOpen(true)}>
            Logout
          </TextButton>
        </UserContainer>
      </NavContainer>
      <Menu
        anchorEl={profileMenuAnchor}
        open={Boolean(profileMenuAnchor)}
        onClose={() => setProfileMenuAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem
          component={LinkR}
          to="/profile"
          onClick={() => setProfileMenuAnchor(null)}
        >
          <ListItemIcon>
            <PersonOutlineRounded fontSize="small" />
          </ListItemIcon>
          <ListItemText>Profile</ListItemText>
        </MenuItem>
      </Menu>
      <Dialog
        open={logoutDialogOpen}
        onClose={() => setLogoutDialogOpen(false)}
        aria-labelledby="logout-dialog-title"
        aria-describedby="logout-dialog-description"
      >
        <DialogTitle id="logout-dialog-title">Confirm logout</DialogTitle>
        <DialogContent>
          <DialogContentText id="logout-dialog-description">
            Are you sure you want to log out?
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ gap: 1.5, px: 3, pb: 2.5 }}>
          <Button
            onClick={() => setLogoutDialogOpen(false)}
            variant="outlined"
            startIcon={<CloseRounded />}
            autoFocus
            sx={{
              borderColor: "#cbd5e1",
              borderRadius: "10px",
              color: "#475569",
              fontWeight: 700,
              px: 2,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#f8fafc",
                borderColor: "#64748b",
              },
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={handleLogout}
            variant="contained"
            color="error"
            startIcon={<LogoutRounded />}
            sx={{
              background: "linear-gradient(135deg, #ef4444 0%, #be123c 100%)",
              borderRadius: "10px",
              boxShadow: "0 6px 16px rgba(190, 18, 60, 0.28)",
              fontWeight: 700,
              px: 2.25,
              textTransform: "none",
              "&:hover": {
                background: "linear-gradient(135deg, #dc2626 0%, #9f1239 100%)",
                boxShadow: "0 8px 20px rgba(190, 18, 60, 0.36)",
              },
            }}
          >
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </Nav>
  );
};

export default Navbar;
