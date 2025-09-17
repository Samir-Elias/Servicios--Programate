import { Linking } from 'react-native';
import { Business } from '../types';

export class DeepLinkService {
  private static instance: DeepLinkService;

  static getInstance(): DeepLinkService {
    if (!DeepLinkService.instance) {
      DeepLinkService.instance = new DeepLinkService();
    }
    return DeepLinkService.instance;
  }

  // Configurar el esquema de deep links
  private readonly SCHEME = 'progamate';
  private readonly DOMAIN = 'progamate.app'; // Para web fallback

  // === GENERAR QR CODES ===
  
  // Generar URL para acceso directo a negocio
  generateBusinessQRUrl(businessId: string, moduleType?: string): string {
    const baseUrl = `https://${this.DOMAIN}/business/${businessId}`;
    if (moduleType) {
      return `${baseUrl}?module=${moduleType}`;
    }
    return baseUrl;
  }

  // Generar URL para acceso directo a módulo específico
  generateModuleQRUrl(businessId: string, moduleType: string): string {
    return `https://${this.DOMAIN}/module/${businessId}/${moduleType}`;
  }

  // Generar deep link para la app nativa
  generateAppDeepLink(businessId: string, moduleType?: string): string {
    const baseUrl = `${this.SCHEME}://business/${businessId}`;
    if (moduleType) {
      return `${baseUrl}?module=${moduleType}`;
    }
    return baseUrl;
  }

  // === PROCESAR DEEP LINKS ===
  
  // Procesar URL cuando la app se abre desde un QR
  async processIncomingURL(url: string): Promise<{
    type: 'business' | 'module' | 'unknown';
    businessId?: string;
    moduleType?: string;
    params?: { [key: string]: string };
  }> {
    try {
      // Limpiar la URL
      const cleanUrl = url.replace(/^https?:\/\//, '').replace(/^progamate:\/\//, '');
      
      // Parsear la URL
      const urlParts = cleanUrl.split('/');
      const queryString = urlParts[urlParts.length - 1].includes('?') 
        ? urlParts[urlParts.length - 1].split('?')[1] 
        : '';
      
      const params = this.parseQueryString(queryString);

      if (urlParts[0] === 'business') {
        const businessId = urlParts[1];
        return {
          type: 'business',
          businessId,
          moduleType: params.module,
          params,
        };
      } else if (urlParts[0] === 'module') {
        const businessId = urlParts[1];
        const moduleType = urlParts[2];
        return {
          type: 'module',
          businessId,
          moduleType,
          params,
        };
      }

      return { type: 'unknown' };
    } catch (error) {
      console.error('Error procesando deep link:', error);
      return { type: 'unknown' };
    }
  }

  // Parsear query string
  private parseQueryString(queryString: string): { [key: string]: string } {
    const params: { [key: string]: string } = {};
    if (queryString) {
      queryString.split('&').forEach(param => {
        const [key, value] = param.split('=');
        if (key && value) {
          params[decodeURIComponent(key)] = decodeURIComponent(value);
        }
      });
    }
    return params;
  }

  // === CONFIGURAR LISTENERS ===
  
  // Configurar listener para deep links
  setupDeepLinkListener(
    onBusinessAccess: (businessId: string, moduleType?: string) => void,
    onModuleAccess: (businessId: string, moduleType: string) => void
  ) {
    // Listener para cuando la app está abierta
    const handleUrl = (url: string) => {
      this.processIncomingURL(url).then(result => {
        if (result.type === 'business' && result.businessId) {
          onBusinessAccess(result.businessId, result.moduleType);
        } else if (result.type === 'module' && result.businessId && result.moduleType) {
          onModuleAccess(result.businessId, result.moduleType);
        }
      });
    };

    // Listener para cuando la app se abre desde un deep link
    Linking.addEventListener('url', ({ url }) => handleUrl(url));

    // Verificar si la app se abrió con un deep link
    Linking.getInitialURL().then(url => {
      if (url) {
        handleUrl(url);
      }
    });

    return () => {
      Linking.removeAllListeners('url');
    };
  }

  // === GENERAR QR CODES PARA CARTELES ===
  
  // Generar datos para QR de cartel de negocio
  generateBusinessQRData(business: Business): {
    url: string;
    fallbackUrl: string;
    qrData: string;
    displayText: string;
  } {
    const businessUrl = this.generateBusinessQRUrl(business.id);
    const fallbackUrl = `https://${this.DOMAIN}/web/business/${business.id}`;
    
    return {
      url: businessUrl,
      fallbackUrl,
      qrData: businessUrl,
      displayText: `Escanea para acceder a ${business.name}`,
    };
  }

  // Generar datos para QR de módulo específico
  generateModuleQRData(business: Business, moduleType: string): {
    url: string;
    fallbackUrl: string;
    qrData: string;
    displayText: string;
  } {
    const moduleUrl = this.generateModuleQRUrl(business.id, moduleType);
    const fallbackUrl = `https://${this.DOMAIN}/web/module/${business.id}/${moduleType}`;
    
    const moduleNames: { [key: string]: string } = {
      'verduleria': 'Verdulería',
      'ensaladas': 'Ensaladas',
      'peluqueria': 'Peluquería',
      'restaurante': 'Restaurante',
      'reservas': 'Reservas',
    };

    return {
      url: moduleUrl,
      fallbackUrl,
      qrData: moduleUrl,
      displayText: `Escanea para acceder a ${moduleNames[moduleType] || moduleType} de ${business.name}`,
    };
  }

  // === VALIDACIÓN DE URLS ===
  
  // Validar si una URL es válida para la app
  isValidPrograMateURL(url: string): boolean {
    return url.includes(this.DOMAIN) || url.startsWith(`${this.SCHEME}://`);
  }

  // === UTILIDADES ===
  
  // Abrir URL en navegador como fallback
  async openInBrowser(url: string): Promise<boolean> {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error abriendo URL:', error);
      return false;
    }
  }

  // Generar URL de descarga de la app
  generateAppDownloadURL(): string {
    return `https://${this.DOMAIN}/download`;
  }

  // Generar URL de información de la app
  generateAppInfoURL(): string {
    return `https://${this.DOMAIN}/info`;
  }
}

// Instancia singleton
export const deepLinkService = DeepLinkService.getInstance();
