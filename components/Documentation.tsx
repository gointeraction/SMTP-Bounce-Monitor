import React from 'react';
import { LightbulbIcon } from './icons';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <section className="mb-10">
    <h2 className="text-2xl font-bold text-sky-400 mb-4 border-b border-slate-600 pb-2">{title}</h2>
    <div className="space-y-4 text-slate-300">{children}</div>
  </section>
);

const Code: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <code className="bg-slate-900 text-sky-300 px-2 py-1 rounded-md font-mono text-sm">
    {children}
  </code>
);

const AdviceBox: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="bg-sky-900/50 border border-sky-700 rounded-lg p-4 my-4 flex items-start space-x-4">
        <LightbulbIcon className="h-6 w-6 text-sky-400 flex-shrink-0 mt-1" />
        <div>
            <h4 className="font-bold text-sky-300 mb-1">Consejo Práctico</h4>
            <div className="text-sky-200">{children}</div>
        </div>
    </div>
);

const Documentation: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-white mb-4">Documentación Avançada y Consejos Prácticos</h1>
      <p className="text-lg text-slate-400 mb-12">
        Esta guía no solo describe las funcionalidades de la aplicación, sino que también ofrece consejos prácticos y una visión más profunda para ayudarte a entender los conceptos clave de la gestión de rebotes de correo.
      </p>

      <div className="bg-slate-800 p-8 rounded-xl shadow-lg">
        <Section title="1. Propósito y Visión General">
          <p>
            El <strong>Monitor de Rebotes SMTP</strong> es un dashboard para monitorear, analizar y gestionar correos electrónicos rebotados. Su objetivo es proporcionar una visión clara de la salud de la entrega de correos, proteger la <strong>reputación del remitente</strong> y automatizar la limpieza de listas de correo.
          </p>
          <p>
            Una alta tasa de rebotes es una señal de alerta para los proveedores de servicios de Internet (ISPs) como Gmail y Outlook. Si ignoras los rebotes, tu dominio o dirección IP puede ser marcado como spam, resultando en que incluso tus correos legítimos terminen en la carpeta de correo no deseado o sean bloqueados por completo.
          </p>
           <AdviceBox>
             La gestión proactiva de rebotes no es opcional, es una práctica esencial para cualquiera que envíe correos electrónicos a escala. Mantener una tasa de rebotes por debajo del 2% es un estándar de la industria para una buena reputación de envío.
           </AdviceBox>
        </Section>

        <Section title="2. Funcionalidades Detalladas">
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">Dashboard</h3>
              <p>
                Es el centro de mando. Ofrece una visión instantánea del estado de los rebotes a través de:
              </p>
              <ul className="list-disc ml-6 mt-2 space-y-2">
                <li><strong>Tarjetas de Estadísticas:</strong> Métricas clave. Un pico en "Rebotes Duros" puede indicar que tu lista de correo está desactualizada. Un aumento en "Rebotes Suaves" podría señalar un problema temporal con un servidor de destino o que tu contenido está siendo filtrado.</li>
                <li><strong>Tabla de Rebotes Recientes:</strong> Una lista detallada de cada rebote. El indicador visual (fondo rojizo y un icono de escudo) te permite ver instantáneamente qué problemas ya han sido manejados (movidos a supresión) sin necesidad de cruzar referencias.</li>
              </ul>
              <AdviceBox>
                Monitorea las tendencias, no solo los números absolutos. Un aumento repentino y sostenido en cualquier tipo de rebote después de una nueva campaña de correo electrónico es una señal clara de que algo necesita ser investigado, ya sea la calidad de la lista, el contenido del correo o la configuración del servidor.
              {/* FIX: Corrected typo in closing tag. */}
              </AdviceBox>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white mb-2">Procesamiento de Rebotes</h3>
              <p>
                Esta sección simula el "cerebro" del sistema. Utiliza expresiones regulares (regex) en <Code>services/bounceProcessor.ts</Code> para analizar un correo de rebote sin procesar, extraer la información clave y clasificarlo.
              </p>
              <ol className="list-decimal ml-6 mt-2 space-y-2">
                <li>Primero, identifica al destinatario buscando patrones estándar como <Code>Final-Recipient: rfc822;</Code>.</li>
                <li>Luego, intenta hacer coincidir el contenido con patrones específicos: busca quejas de spam (<Code>Feedback-Type: abuse</Code>), luego rebotes duros (códigos <Code>5xx</Code> con palabras clave como "no such user"), y finalmente rebotes suaves (códigos <Code>4xx</Code> o <Code>5xx</Code> temporales como "mailbox full").</li>
                <li>Si no encuentra una coincidencia, lo clasifica como <Code>Unknown</Code> para una revisión manual.</li>
              </ol>
               <AdviceBox>
                En un sistema de producción real, este proceso no sería manual. Configurarías un "worker" o un "cron job" que se ejecute periódicamente (ej. cada 5 minutos) para leer un buzón dedicado (como <Code>bounces@tudominio.com</Code>) vía IMAP o POP3, procesar cada mensaje y registrar los resultados en una base de datos.
              </AdviceBox>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-white mb-2">Lista de Supresión</h3>
              <p>
                Esta es tu lista de "no contactar". Los correos que resultan en un <Code>Rebote Duro</Code> o <Code>Queja de Spam</Code> se añaden aquí automáticamente. Enviar correos repetidamente a estas direcciones es la forma más rápida de dañar tu reputación.
              </p>
              <AdviceBox>
                La función de "Reactivar" debe usarse con extrema precaución. Un caso de uso legítimo es si un cliente te contacta directamente y confirma que su dirección de correo electrónico ahora está activa (por ejemplo, "mi buzón estaba lleno pero ya lo he limpiado"). Nunca reactives una dirección que fue reportada por spam.
              </AdviceBox>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-white mb-2">Guía de Configuración (IA)</h3>
              <p>
                 Aprovechando la API de Gemini, esta sección actúa como un consultor experto bajo demanda. Genera una guía técnica sobre cómo configurar un servidor SMTP para el monitoreo de rebotes, cubriendo temas complejos como <Code>Return-Path</Code>, <Code>VERP</Code>, y Bucles de Retroalimentación (FBLs).
              </p>
              <AdviceBox>
                 Usa la guía generada como un punto de partida sólido, no como una solución final. Las configuraciones específicas pueden variar según tu proveedor de servicios de correo (Postfix, Exim, SendGrid, etc.). Siempre adapta las recomendaciones a tu infraestructura y consulta la documentación oficial de tu proveedor.
              </AdviceBox>
            </div>
          </div>
        </Section>

        <Section title="3. Arquitectura y Flujo de Datos">
          <p>
            Construida con React, la aplicación utiliza un estado centralizado en el componente raíz <Code>App.tsx</Code>. Este enfoque (<Code>lifting state up</Code>) es simple y efectivo para este tamaño de aplicación. Los datos fluyen de arriba hacia abajo (<Code>App.tsx</Code> -> <Code>Dashboard</Code>), y los eventos fluyen de abajo hacia arriba (un clic en <Code>SuppressionList</Code> llama a una función definida en <Code>App.tsx</Code>).
          </p>
           <AdviceBox>
            Para una aplicación a gran escala con muchos componentes anidados, pasar props a través de múltiples niveles ("prop drilling") puede volverse engorroso. En ese caso, considera una solución de gestión de estado más avanzada como Redux, Zustand o el Context API de React para un manejo más eficiente y desacoplado del estado.
           </AdviceBox>
        </Section>
        
        <Section title="4. Consejos Finales y Siguientes Pasos">
            <h3 className="text-xl font-semibold text-white mb-2">Hoja de Ruta para Producción</h3>
            <p>Para llevar esta aplicación de una simulación a un sistema de producción completo, considera los siguientes pasos:</p>
            <ul className="list-disc ml-6 mt-2 space-y-2">
                <li><strong>Backend y Base de Datos:</strong> Crea un servicio de backend (ej. en Node.js, Python) que implemente la lógica del <Code>bounceProcessor</Code>. Almacena los resultados en una base de datos (como PostgreSQL o MongoDB) para persistencia y análisis histórico.</li>
                <li><strong>API:</strong> El frontend de React consumiría los datos desde el backend a través de una API REST o GraphQL.</li>
                <li><strong>Gráficos Históricos:</strong> Con los datos almacenados, puedes crear gráficos de series temporales para visualizar las tasas de rebote a lo largo del tiempo, por campaña o por tipo de correo.</li>
                <li><strong>Sistema de Alertas:</strong> Implementa un sistema que te notifique (vía Slack o email) si la tasa de rebotes excede un umbral predefinido, permitiéndote reaccionar rápidamente a los problemas.</li>
            </ul>
        </Section>

      </div>
    </div>
  );
};

export default Documentation;