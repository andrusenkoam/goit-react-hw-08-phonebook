import React from 'react';
import { useSelector } from 'react-redux';
import { Section } from 'components/Section/Section';
import { selectIsLoggedIn, selectUserName } from '../../redux/selectors';
import { UserTitle, HomeTitle, UserText, UserLink } from './Home.styled';

export const Home = () => {
  const userName = useSelector(selectUserName);
  const isLoggedIn = useSelector(selectIsLoggedIn);
  const user = isLoggedIn ? userName : 'Guest';

  return (
    <Section>
      <UserTitle>Hello {user} </UserTitle>
      <HomeTitle>Welcome to the PhoneBook</HomeTitle>
      {isLoggedIn ? (
        <>
          <UserText>Thank you for using this website.</UserText>
          <UserText>
            Please, check your <UserLink to="/contacts">Contacts</UserLink>
          </UserText>
        </>
      ) : (
        <UserText>
          You can <UserLink to="/register">Register</UserLink> or{' '}
          <UserLink to="/login">LogIn</UserLink> to your account
        </UserText>
      )}
    </Section>
  );
};
