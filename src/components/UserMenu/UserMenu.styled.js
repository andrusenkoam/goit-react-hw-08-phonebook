import styled from 'styled-components';

export const UserMenuWraper = styled.div`
  display: flex;
  align-items: center;
  color: rgb(5, 95, 8);
  font-size: 18px;
`;

export const UserEmail = styled.p`
  /* margin-right: 5px; */
`;

export const LogoutBtn = styled.button`
  display: block;
  margin-left: 5px;
  padding: 8px 6px;
  border: 1px solid rgb(5, 95, 8);
  border-radius: 4px;
  background-color: transparent;
  color: rgb(5, 95, 8);
  font-size: 15px;
  cursor: pointer;
  transition: border-color 250ms ease, background-color 250ms ease,
    color 250ms ease;

  &:hover,
  &:focus {
    border-color: transparent;
    background-color: #abe0bc;
    color: white;
  }
`;
