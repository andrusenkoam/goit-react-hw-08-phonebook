import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const UserTitle = styled.h1`
  margin-top: 20px;
  padding: 5px;
  color: rgb(5, 95, 8);
  text-align: center;
  font-size: 42px;
`;

export const HomeTitle = styled.h2`
  margin-top: 40px;
  margin-bottom: 20px;
  padding: 5px;
  color: rgb(5, 95, 8);
  text-align: center;
  font-size: 34px;
`;

export const UserText = styled.p`
  padding: 5px;
  color: rgb(5, 95, 8);
  text-align: center;
  font-size: 28px;
`;

export const UserLink = styled(Link)`
  text-decoration: none;
  color: red;
`;
