import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const NoPageTitle = styled.h2`
  margin-top: 100px;
  margin-bottom: 20px;
  color: rgb(5, 95, 8);
  text-align: center;
  font-size: 42px;
`;

export const NoPageLink = styled(Link)`
  display: block;
  text-decoration: none;
  color: red;
  text-align: center;
  font-size: 28px;
`;
