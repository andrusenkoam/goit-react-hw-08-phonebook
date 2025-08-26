import React from 'react';
import PropTypes from 'prop-types';
import { SectionWraper, SectionTitle } from './Section.styled';

export const Section = ({ title, children }) => {
  return (
    <SectionWraper>
      {title && <SectionTitle>{title}</SectionTitle>}
      {children}
    </SectionWraper>
  );
};

Section.propTypes = {
  title: PropTypes.string,
  children: PropTypes.node.isRequired,
};
