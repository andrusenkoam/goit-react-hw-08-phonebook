import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { Navigation } from 'components/Navigation/Navigation';
import { Loader } from 'components/Loader/Loader';
import { Container, PageHeader, NavBar } from './Layout.styled';

export const Layout = () => {
  return (
    <Container>
      <PageHeader>
        <NavBar>
          <Navigation />
        </NavBar>
      </PageHeader>
      <main>
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
      <ToastContainer />
    </Container>
  );
};
