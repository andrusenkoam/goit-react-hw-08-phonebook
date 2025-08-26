import React from 'react';
import { useSelector } from 'react-redux';
import { selectIsLoggedIn } from '../../redux/selectors';
import { UserMenu } from 'components/UserMenu/UserMenu';
import { NavList, NavItem, NavigationLink } from './Navigation.styled';

export const Navigation = () => {
  const isLoggedIn = useSelector(selectIsLoggedIn);

  return (
    <>
      <NavList>
        <NavItem>
          <NavigationLink to="/">Home</NavigationLink>
        </NavItem>
        {isLoggedIn && (
          <NavItem>
            <NavigationLink to="/contacts">Contacts</NavigationLink>
          </NavItem>
        )}
      </NavList>
      {isLoggedIn ? (
        <UserMenu />
      ) : (
        <NavList>
          <NavItem>
            <NavigationLink to="/register">Register</NavigationLink>
          </NavItem>
          <NavItem>
            <NavigationLink to="/login">LogIn</NavigationLink>
          </NavItem>
        </NavList>
      )}
    </>
  );
};
