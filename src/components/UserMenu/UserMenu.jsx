import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { selectUserEmail } from '../../redux/selectors';
import { logOut } from '../../redux/operations';
import { UserMenuWraper, UserEmail, LogoutBtn } from './UserMenu.styled';

export const UserMenu = () => {
  const userEmail = useSelector(selectUserEmail);
  const dispatch = useDispatch();

  return (
    <UserMenuWraper>
      <UserEmail>{userEmail}</UserEmail>
      <LogoutBtn type="button" onClick={() => dispatch(logOut())}>
        LogOut
      </LogoutBtn>
    </UserMenuWraper>
  );
};
