import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

import Heading from '@theme/Heading';
import styles from './index.module.css';

const REPO_URL = 'https://github.com/Saisho137/Arka';

const problems = [
  {
    title: 'Sobreventa por concurrencia',
    description: 'Reserva de stock síncrona por gRPC con lock pesimista: un pedido nunca supera el inventario real.',
  },
  {
    title: 'Inventario manual',
    description: 'El stock vive en ms-inventory, con el historial de cada movimiento.',
  },
  {
    title: 'Pedidos sin flujo automatizado',
    description: 'Sagas orquestadas por ms-order, con compensaciones cuando un paso falla.',
  },
  {
    title: 'Clientes desinformados',
    description: 'Notificaciones por email en cada cambio de estado del pedido.',
  },
];

const features = [
  {
    title: '9 Microservicios',
    description: 'Clean Architecture con Java 21, Spring Boot 4, WebFlux y Virtual Threads. Paradigma híbrido reactivo/imperativo.',
  },
  {
    title: 'Event-Driven',
    description: 'Kafka 8 (KRaft) como broker central. Saga Pattern, Outbox, Event Sourcing y CQRS para consistencia distribuida.',
  },
  {
    title: 'Zero Trust',
    description: 'API Gateway con JWT (Entra ID / Cognito), Tenant Restrictions B2B, gRPC interno y persistencia políglota.',
  },
];

function Feature({title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center padding-horiz--md padding-vert--lg">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <p className={styles.intro}>
          Backend event-driven de un e-commerce B2B para un distribuidor de accesorios de PC en
          Colombia y LATAM: 9 microservicios en Java y Spring Boot comunicados por Kafka y gRPC.
          Proyecto final del programa AceleraTI de Bancolombia y Pragma.
        </p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" href={REPO_URL}>
            Ver el código en GitHub
          </Link>
          <Link className={clsx('button button--lg', styles.ghostButton)} to="/docs/contexto-negocio">
            Explorar documentación →
          </Link>
        </div>
      </div>
    </header>
  );
}

function WhatIsArka() {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2">¿Qué es Arka?</Heading>
        <p className={styles.lead}>
          Arka vende accesorios de PC al por mayor a almacenes que pagan con facturación diferida
          (30 a 60 días). Su operación manual ya no daba abasto con el volumen de pedidos: esta
          plataforma resuelve sus cuatro problemas de negocio.
        </p>
        <div className="row">
          {problems.map(({title, description}) => (
            <div key={title} className="col col--3 margin-bottom--md">
              <Heading as="h3" className={styles.problemTitle}>
                {title}
              </Heading>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Architecture() {
  return (
    <section className={clsx(styles.section, styles.sectionAlt)}>
      <div className="container">
        <Heading as="h2">Arquitectura</Heading>
        <p className={styles.lead}>
          Un API Gateway como único punto de entrada, una base de datos por servicio y Kafka como eje
          de la comunicación asíncrona.
        </p>
        <Link to="/docs/diagramas" className={styles.diagram}>
          <img
            src={useBaseUrl('/img/arka-c4-l2.png')}
            alt="Diagrama de contenedores de Arka (C4 nivel 2): API Gateway, 9 microservicios, sus bases de datos y Apache Kafka"
            width={1528}
            height={848}
            loading="lazy"
            decoding="async"
          />
        </Link>
        <div className="row">
          {features.map((props) => (
            <Feature key={props.title} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="Inicio"
      description="Arka: backend event-driven de un e-commerce B2B con 9 microservicios en Java 21, Spring Boot 4, Kafka y gRPC. Documentación técnica y código en GitHub.">
      <HomepageHeader />
      <main>
        <WhatIsArka />
        <Architecture />
      </main>
    </Layout>
  );
}
