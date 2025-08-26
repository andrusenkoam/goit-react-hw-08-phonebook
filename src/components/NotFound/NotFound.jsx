import React from 'react';
import { Section } from 'components/Section/Section';
import { NoPageTitle, NoPageLink } from './NotFound.styled';

export const NotFound = () => {
  return (
    <Section>
      <NoPageTitle>Sorry. This page isn't found!</NoPageTitle>
      <NoPageLink to="/">Go Home</NoPageLink>
    </Section>
  );
};
