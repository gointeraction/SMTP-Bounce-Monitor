import React from 'react';
import { View } from '../types';
import { DashboardIcon, GuideIcon, SuppressionIcon, ProcessingIcon, DownloadIcon } from './icons';

interface SidebarProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const NavItem: React.FC<{
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => {
    const activeClasses = 'bg-slate-700 text-white';
    const inactiveClasses = 'text-slate-400 hover:bg-slate-700 hover:text-white';
    return (
        <li
            onClick={onClick}
            className={`flex items-center p-3 my-1 rounded-lg cursor-pointer transition-colors duration-200 ${isActive ? activeClasses : inactiveClasses}`}
        >
            {icon}
            <span className="ml-3 font-medium">{label}</span>
        </li>
    );
};


const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView }) => {
  const handleDownloadScript = () => {
    const scriptContent = `
# smtp_monitor.py
# Este es un script de ejemplo para monitorear un archivo de registro de servidor de correo (como Postfix)
# y enviar los datos de rebote a la API de tu Dashboard de Monitoreo SMTP.

import time
import re
import requests
import json
import os

# --- CONFIGURACIÓN ---
# ¡IMPORTANTE! Modifica estas variables para que coincidan con tu entorno.

# Ruta al archivo de registro de tu servidor de correo.
# Ejemplo para Postfix en Debian/Ubuntu: '/var/log/mail.log'
# Ejemplo para Exim en cPanel: '/var/log/exim_mainlog'
LOG_FILE_PATH = '/var/log/mail.log'

# El endpoint de la API de tu dashboard donde se deben enviar los datos de rebote.
# NOTA: Esta es una URL hipotética. Deberás implementar un backend que reciba estos datos.
API_ENDPOINT = 'https://tu-dashboard.com/api/bounces'

# Una clave de API para asegurar tu endpoint (recomendado).
API_KEY = 'TU_CLAVE_DE_API_SECRETA'

# --- FIN DE LA CONFIGURACIÓN ---

# Expresión regular para capturar rebotes en un log de Postfix.
# Esta regex busca líneas que indiquen un fallo de entrega (status=bounced)
# y extrae el destinatario (to) y el motivo (diag).
# Ejemplo de línea de log:
# ... postfix/smtp[...]: ... to=<user@invalid-domain.com>, ... status=bounced (host ... said: 550 5.1.1 <user@invalid-domain.com>: Recipient address rejected: User unknown in virtual mailbox table)
BOUNCE_REGEX = re.compile(r'to=<([^>]+)>, .* status=bounced \\((.*)\\)')


def send_bounce_to_dashboard(bounce_data):
    """
    Envía los datos del rebote procesado al endpoint de la API del dashboard.
    """
    headers = {
        'Content-Type': 'application/json',
        'X-API-Key': API_KEY
    }
    try:
        response = requests.post(API_ENDPOINT, data=json.dumps(bounce_data), headers=headers, timeout=10)
        if response.status_code == 201:
            print(f"Éxito: Rebote para {bounce_data['recipient']} enviado al dashboard.")
        else:
            print(f"Error: No se pudo enviar el rebote. El servidor respondió con {response.status_code}: {response.text}")
    except requests.exceptions.RequestException as e:
        print(f"Error de red: No se pudo conectar al endpoint de la API. {e}")


def parse_log_line(line):
    """
    Analiza una línea de log para ver si coincide con un patrón de rebote.
    Si coincide, formatea los datos y los envía al dashboard.
    """
    match = BOUNCE_REGEX.search(line)
    if match:
        recipient = match.group(1)
        reason = match.group(2)
        
        # Clasificación simple del tipo de rebote basada en el código de estado SMTP.
        # 5xx indica un rebote duro (permanente).
        # 4xx indica un rebote suave (temporal), aunque Postfix puede reintentarlo, por lo que 'bounced' suele ser definitivo.
        bounce_type = 'Hard' if ' 5' in reason else 'Soft'

        bounce_payload = {
            'recipient': recipient,
            'reason': reason,
            'type': bounce_type,
            # El backend debería generar el 'id', 'timestamp', 'status' y 'suppressed'.
        }
        
        print(f"Rebote detectado: {recipient} - Motivo: {reason}")
        send_bounce_to_dashboard(bounce_payload)


def follow_log_file(file_path):
    """
    Monitorea un archivo de registro en tiempo real, similar a 'tail -f'.
    """
    if not os.path.exists(file_path):
        print(f"Error: El archivo de registro no se encuentra en '{file_path}'. Verifica la ruta en la configuración.")
        return

    print(f"Iniciando monitoreo del archivo de registro: {file_path}")
    print("Presiona Ctrl+C para detener.")
    
    with open(file_path, 'r') as file:
        # Ir al final del archivo
        file.seek(0, 2)
        while True:
            try:
                line = file.readline()
                if not line:
                    time.sleep(0.1)  # Esperar a que se escriban nuevas líneas
                    continue
                parse_log_line(line)
            except KeyboardInterrupt:
                print("\\nMonitoreo detenido por el usuario.")
                break
            except Exception as e:
                print(f"Ocurrió un error inesperado: {e}")
                time.sleep(5) # Esperar antes de reintentar

if __name__ == "__main__":
    follow_log_file(LOG_FILE_PATH)
`.trim();

    const blob = new Blob([scriptContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'smtp_monitor.py';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <aside className="w-64 bg-slate-800 p-4 flex flex-col">
      <div className="flex items-center mb-8">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-sky-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <h1 className="text-xl font-bold text-white ml-2">SMTP Monitor</h1>
      </div>
      <nav>
        <ul>
          <NavItem 
            icon={<DashboardIcon className="h-6 w-6" />}
            label="Dashboard"
            isActive={currentView === View.DASHBOARD}
            onClick={() => setCurrentView(View.DASHBOARD)}
          />
           <NavItem 
            icon={<ProcessingIcon className="h-6 w-6" />}
            label="Procesamiento"
            isActive={currentView === View.PROCESSING}
            onClick={() => setCurrentView(View.PROCESSING)}
          />
          <NavItem 
            icon={<SuppressionIcon className="h-6 w-6" />}
            label="Lista de Supresión"
            isActive={currentView === View.SUPPRESSION_LIST}
            onClick={() => setCurrentView(View.SUPPRESSION_LIST)}
          />
          <NavItem 
            icon={<GuideIcon className="h-6 w-6" />}
            label="Guía de Configuración"
            isActive={currentView === View.CONFIGURATION}
            onClick={() => setCurrentView(View.CONFIGURATION)}
          />
           <NavItem 
            icon={<DownloadIcon className="h-6 w-6" />}
            label="Descargar Script"
            isActive={false}
            onClick={handleDownloadScript}
          />
        </ul>
      </nav>
      <div className="mt-auto text-center text-xs text-slate-500">
        <p>Potenciado por Gemini</p>
        <p>&copy; 2023</p>
      </div>
    </aside>
  );
};

export default Sidebar;