--
-- PostgreSQL database dump
--

\restrict NY9xUxc2eegRIsOHI8W6MesAOeXeDd1pfxOKnk0ZKaLPWBIeiJxKzwTBhpAFIpJ

-- Dumped from database version 19.0 (Postgres.app)
-- Dumped by pg_dump version 19.0 (Postgres.app)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: products; Type: TABLE; Schema: public; Owner: umapathivasireddy
--

CREATE TABLE public.products (
    id character varying(50) NOT NULL,
    name character varying(255) NOT NULL,
    category character varying(100),
    price numeric(10,2) NOT NULL,
    unit character varying(100),
    description text,
    image text,
    stock integer DEFAULT 0,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.products OWNER TO umapathivasireddy;

--
-- Data for Name: products; Type: TABLE DATA; Schema: public; Owner: umapathivasireddy
--

COPY public.products (id, name, category, price, unit, description, image, stock, created_at) FROM stdin;
p1	Fresh Whole Pooja Coconut	coconuts	40.00	1 piece	Fresh coconut for daily pooja	\N	100	2026-12-22 18:18:56.487892
\.


--
-- Name: products products_pkey; Type: CONSTRAINT; Schema: public; Owner: umapathivasireddy
--

ALTER TABLE ONLY public.products
    ADD CONSTRAINT products_pkey PRIMARY KEY (id);


--
-- PostgreSQL database dump complete
--

\unrestrict NY9xUxc2eegRIsOHI8W6MesAOeXeDd1pfxOKnk0ZKaLPWBIeiJxKzwTBhpAFIpJ

