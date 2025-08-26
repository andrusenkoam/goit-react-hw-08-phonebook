import styled from 'styled-components';
import { NavLink } from 'react-router-dom';

export const NavList = styled.ul`
  display: flex;

  & :not(:first-child) {
    margin-left: 20px;
  }
`;

export const NavItem = styled.li``;

export const NavigationLink = styled(NavLink)`
  display: block;
  padding: 20px 0;
  color: rgb(5, 95, 8);
  font-size: 24px;
  text-decoration: none;

  &.active {
    color: red;
  }
`;
