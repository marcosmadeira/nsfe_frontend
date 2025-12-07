import { useState, useEffect } from "react";
import MetricsCard from "@/components/MetricsCard";
import FileUpload from "@/components/FileUpload";
import ConversionInterface from "@/components/ConversionInterface";
import { useTheme } from "@/hooks/useTheme";
import { LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import SupportTicket from "@/components/SupportTicket";
import TicketManagement from "@/components/TicketManagement";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ROICalculator from "@/components/ROICalculator";

import { 
  FileText, 
  CheckCircle, 
  TrendingUp, 
  Clock,
  Zap,
  Shield,
  Star,
  Users,
  Download,
  Play,
  ArrowRight,
  Award,
  Globe,
  Lock,
  Sparkles,
  ChevronRight,
  Mail,
  MessageSquare,
  Sun,
  Moon
} from "lucide-react";

const Homepage = () => {
    const [currentStep, setCurrentStep] = useState(1);
    const [uploadedFile, setUploadedFile] = useState(null);
    const [conversionComplete, setConversionComplete] = useState(false);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false);
    
    const [metrics, setMetrics] = useState({
        pdfsLoaded: 1247,
        processed: 1189,
        successRate: 98.3,
        timeSaved: 42.5
    });

    useEffect(() => {
    document.title = "Alivee - Automação de NFS-e Inteligente";
  }, []);
    // Component implementation will go here
    
 
    return (
    <div className="min-h-full bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10">
        <div className="absolute inset-0 bg-grid-white/10 bg-grid-16 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))]" />
        <div className="relative container mx-auto px-6 py-20 lg:py-32">
          <div className="text-center max-w-4xl mx-auto">
            <Badge variant="secondary" className="mb-6 px-4 py-2 text-xl font-medium">
              <Sparkles className="w-4 h-4 mr-2" />
              🚀 Sua equipe fiscal no modo turbo
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary via-primary/80 to-secondary bg-clip-text text-transparent leading-tight">
                      Transforme documentos físicos em dados digitais estruturados
              <span className="block text-gradient"></span>
            </h1>
            <p className="text-2xl text-muted-foreground mt-6 max-w-3xl mx-auto leading-relaxed">
                      Nossa plataforma avançada de OCR e processamento de linguagem natural converte qualquer documento físico ou digital em dados estruturados e acionáveis.
                      {/* <span className="block text-gradient">Inclui geração automática de XML ABRASF para integração com o Domínio.</span> */}

            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="text-lg px-8 py-6"
                  onClick={() => window.open('https://wa.me/5511976860267?text=Olá! Gostaria de saber mais informações sobre o Alivee, pode me ajudar?', '_blank')}
                >
                  <MessageSquare className="w-5 h-5 mr-2" />
                            Demonstração gratuita
                </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-6"
                onClick={() => window.location.href = "/login"}
              >
                <MessageSquare className="w-5 h-5 mr-2" />
                Entrar na conta
              </Button>
            </div>
            {/* <div className="flex items-center justify-center gap-8 mt-12 text-sm text-muted-foreground"> */}
              {/* <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                Gratuito para começar
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                Sem cartão de crédito
              </div> */}
              {/* <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-primary" />
                Setup em 2 minutos
              </div> */}
            {/* </div> */}
          </div>
        </div>
      </section>

      {/* Social Proof
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-8">
            <p className="text-muted-foreground">Confiado por milhares de profissionais</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
            <div className="text-center">
              <div className="font-bold text-2xl">50k+</div>
              <div className="text-sm text-muted-foreground">Usuários ativos</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-2xl">2M+</div>
              <div className="text-sm text-muted-foreground">PDFs convertidos</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-2xl">99.9%</div>
              <div className="text-sm text-muted-foreground">Uptime</div>
            </div>
            <div className="text-center">
              <div className="font-bold text-2xl">4.9★</div>
              <div className="text-sm text-muted-foreground">Avaliação média</div>
            </div>
          </div>
        </div>
      </section> */}

      <main className="container mx-auto px-6">
        {/* Features Section */}
        <section className="py-20">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
                    🧠 Inteligência Artificial para Transformação Documental
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                    Nossa plataforma utiliza OCR avançado e machine learning para extrair, organizar e estruturar dados de qualquer tipo de documento.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="relative group hover:shadow-lg transition-all duration-300 border-border/50">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Zap className="w-6 h-6 text-primary" />
                </div>
                        <CardTitle>🔍 OCR de Alta Precisão</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                            Reconhecimento de texto avançado que processa documentos fiscais, contratos, faturas e qualquer tipo de arquivo com precisão superior a 98%.
                </p>
              </CardContent>
            </Card>
            
            <Card className="relative group hover:shadow-lg transition-all duration-300 border-border/50">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                  <Shield className="w-6 h-6 text-secondary" />
                </div>
                        <CardTitle>📊 Gestão Inteligente de Dados</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                           Transforme informações desestruturadas em dados organizados, indexados e prontos para análise, integração com sistemas e tomada de decisão.
                </p>
              </CardContent>
            </Card>
            
            <Card className="relative group hover:shadow-lg transition-all duration-300 border-border/50">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Globe className="w-6 h-6 text-primary" />
                </div>
                        <CardTitle>🔄 Automação Fiscal Completa</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                            Geração automática de XML no padrão ABRASF para lançamento de NFS-e no Domínio e outros sistemas, reduzindo erros e tempo operacional.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Interactive Demo Section */}
        {/* <section className="py-20 bg-muted/30 -mx-6 px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Experimente Agora Mesmo
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Faça upload de um PDF e veja a magia acontecer em tempo real
            </p>
          </div> */}

          {/* Step 1: Upload */}
          {/* {currentStep === 1 && (
            <div className="max-w-2xl mx-auto animate-fade-in">
              <Card className="shadow-xl border-border/50">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                    <FileText className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">
                    Faça o upload do seu PDF
                  </h3>
                  <p className="text-muted-foreground mb-8">
                    Selecione ou arraste seu arquivo PDF para começar a conversão
                  </p>
                  <FileUpload 
                    onQueueComplete={(queue) => {
                      console.log('Fila de conversão criada:', queue.name);
                    }}
                    
                  />
                </CardContent>
              </Card>
            </div>
          )} */}

          {/* Step 2: Conversion */}
          {/* {currentStep === 2 && (
            <div className="max-w-2xl mx-auto animate-fade-in">
              <Card className="shadow-xl border-border/50">
                <CardContent className="p-8">
                  <div className="text-center mb-8">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-lg bg-gradient-to-br from-secondary to-secondary/70 flex items-center justify-center">
                      <Zap className="w-8 h-8 text-secondary-foreground" />
                    </div>
                    <h3 className="text-2xl font-semibold mb-4">
                      Configure a conversão
                    </h3>
                    <p className="text-muted-foreground">
                      Escolha o formato desejado para: <span className="font-medium text-foreground">{uploadedFile?.name}</span>
                    </p>
                  </div>
                  <ConversionInterface 
                    initialFiles={uploadedFile ? [uploadedFile] : []}
                    onConversionComplete={() => {
                      setConversionComplete(true);
                      setCurrentStep(3);
                    }}
                  />
                  <div className="mt-6 text-center">
                    <Button 
                      variant="ghost" 
                      onClick={() => setCurrentStep(1)}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      ← Voltar para upload
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )} */}

          {/* Step 3: Download */}
          {/* {currentStep === 3 && conversionComplete && (
            <div className="max-w-2xl mx-auto animate-fade-in">
              <Card className="shadow-xl border-border/50">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-lg bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-semibold mb-4">
                    Conversão concluída!
                  </h3>
                  <p className="text-muted-foreground mb-8">
                    Seu arquivo foi convertido com sucesso. Faça o download abaixo.
                  </p>
                  <div className="space-y-4">
                    <Button size="lg" className="w-full">
                      <Download className="w-5 h-5 mr-2" />
                      Download do arquivo convertido
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="w-full"
                      onClick={() => {
                        setCurrentStep(1);
                        setUploadedFile(null);
                        setConversionComplete(false);
                      }}
                    >
                      Converter novo arquivo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}
        </section> */}

        {/* Testimonials */}
        <section className="py-20 bg-muted/30 -mx-6 px-6">
  <div className="text-center mb-16">
    <h2 className="text-3xl md:text-4xl font-bold mb-4">
      ⚡ Por Que Escolher Nossa Plataforma OCR?
    </h2>
    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
      A solução completa para escritórios de contabilidade e empresas que buscam eficiência na gestão documental.
    </p>
  </div>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
    <div>
      <h3 className="text-2xl font-semibold mb-6">Recursos Avançados</h3>
      <div className="space-y-4">
        <div className="flex items-start">
          <CheckCircle className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" />
          <div>
            <h4 className="font-medium">Processamento Multi-formato</h4>
            <p className="text-muted-foreground">PDF, imagens, documentos digitalizados e até arquivos físicos através de nossos parceiros.</p>
          </div>
        </div>
        <div className="flex items-start">
          <CheckCircle className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" />
          <div>
            <h4 className="font-medium">Extração de Campos Personalizados</h4>
            <p className="text-muted-foreground">Configure quais dados extrair de cada tipo de documento conforme sua necessidade.</p>
          </div>
        </div>
        <div className="flex items-start">
          <CheckCircle className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" />
          <div>
            <h4 className="font-medium">Validação e Enriquecimento de Dados</h4>
            <p className="text-muted-foreground">Nossa IA valida informações e enriquece os dados extraídos com informações relevantes.</p>
          </div>
        </div>
        <div className="flex items-start">
          <CheckCircle className="w-6 h-6 text-primary mt-1 mr-3 flex-shrink-0" />
          <div>
            <h4 className="font-medium">Integração com Sistemas Contábeis</h4>
            <p className="text-muted-foreground">Conecte-se com Domínio, TOTVS, SAP e outros sistemas através de nossa API robusta.</p>
          </div>
        </div>
      </div>
    </div>
    <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-xl p-8 border border-border/50">
      <h3 className="text-2xl font-semibold mb-6">Benefícios para seu Negócio</h3>
      <div className="space-y-6">
        <div>
          <div className="flex justify-between mb-2">
            <span className="font-medium">Redução de tempo operacional</span>
            <span className="font-bold text-primary">85%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: '85%' }}></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-2">
            <span className="font-medium">Diminuição de erros humanos</span>
            <span className="font-bold text-primary">97%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: '97%' }}></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-2">
            <span className="font-medium">Economia de custos</span>
            <span className="font-bold text-primary">72%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: '72%' }}></div>
          </div>
        </div>
        <div>
          <div className="flex justify-between mb-2">
            <span className="font-medium">Aumento da produtividade</span>
            <span className="font-bold text-primary">3x</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div className="bg-primary h-2 rounded-full" style={{ width: '100%' }}></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

        <section className="py-20">
  <div className="text-center mb-16">
    <h2 className="text-3xl md:text-4xl font-bold mb-4">
      🏢 Transforme Diferentes Tipos de Documentos
    </h2>
    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
      Nossa tecnologia OCR avançada processa diversos formatos de documentos para diferentes necessidades empresariais.
    </p>
  </div>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    <Card className="relative group hover:shadow-lg transition-all duration-300 border-border/50 overflow-hidden">
      <div className="h-2 bg-gradient-to-r from-blue-500 to-cyan-500"></div>
      <CardHeader>
        <CardTitle className="flex items-center">
          <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center mr-3">
            <FileText className="w-5 h-5 text-blue-500" />
          </div>
          Documentos Fiscais
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-muted-foreground">
          <li className="flex items-center">
            <ChevronRight className="w-4 h-4 mr-2 text-blue-500" />
            Notas Fiscais de Serviço (NFS-e)
          </li>
          <li className="flex items-center">
            <ChevronRight className="w-4 h-4 mr-2 text-blue-500" />
            Notas Fiscais de Produtos (NF-e)
          </li>
          <li className="flex items-center">
            <ChevronRight className="w-4 h-4 mr-2 text-blue-500" />
            Conhecimentos de Transporte
          </li>
          <li className="flex items-center">
            <ChevronRight className="w-4 h-4 mr-2 text-blue-500" />
            Cupons Fiscais
          </li>
        </ul>
        <div className="mt-4 pt-4 border-t border-border/50">
          <p className="text-sm text-blue-500 font-medium">
            Extração automática de dados + geração de XML ABRASF
          </p>
        </div>
      </CardContent>
    </Card>
    
    <Card className="relative group hover:shadow-lg transition-all duration-300 border-border/50 overflow-hidden">
      <div className="h-2 bg-gradient-to-r from-purple-500 to-pink-500"></div>
      <CardHeader>
        <CardTitle className="flex items-center">
          <div className="w-10 h-10 rounded-lg bg-purple-500/10 flex items-center justify-center mr-3">
            <FileText className="w-5 h-5 text-purple-500" />
          </div>
          Documentos Contábeis
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-muted-foreground">
          <li className="flex items-center">
            <ChevronRight className="w-4 h-4 mr-2 text-purple-500" />
            Contratos e Aditivos
          </li>
          <li className="flex items-center">
            <ChevronRight className="w-4 h-4 mr-2 text-purple-500" />
            Faturas e Boletos
          </li>
          <li className="flex items-center">
            <ChevronRight className="w-4 h-4 mr-2 text-purple-500" />
            Extratos Bancários
          </li>
          <li className="flex items-center">
            <ChevronRight className="w-4 h-4 mr-2 text-purple-500" />
            Comprovantes de Pagamento
          </li>
        </ul>
        <div className="mt-4 pt-4 border-t border-border/50">
          <p className="text-sm text-purple-500 font-medium">
            Classificação automática + organização por período
          </p>
        </div>
      </CardContent>
    </Card>
    
    <Card className="relative group hover:shadow-lg transition-all duration-300 border-border/50 overflow-hidden">
      <div className="h-2 bg-gradient-to-r from-green-500 to-emerald-500"></div>
      <CardHeader>
        <CardTitle className="flex items-center">
          <div className="w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center mr-3">
            <FileText className="w-5 h-5 text-green-500" />
          </div>
          Documentos Diversos
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2 text-muted-foreground">
          <li className="flex items-center">
            <ChevronRight className="w-4 h-4 mr-2 text-green-500" />
            Identidades e Documentos Pessoais
          </li>
          <li className="flex items-center">
            <ChevronRight className="w-4 h-4 mr-2 text-green-500" />
            Comprovantes de Residência
          </li>
          <li className="flex items-center">
            <ChevronRight className="w-4 h-4 mr-2 text-green-500" />
            Laudos e Certidões
          </li>
          <li className="flex items-center">
            <ChevronRight className="w-4 h-4 mr-2 text-green-500" />
            Formulários Personalizados
          </li>
        </ul>
        <div className="mt-4 pt-4 border-t border-border/50">
          <p className="text-sm text-green-500 font-medium">
            Extração de campos específicos + validação de dados
          </p>
        </div>
      </CardContent>
    </Card>
  </div>
</section>

        <section className="py-20 bg-muted/30 -mx-6 px-6">
  <div className="text-center mb-16">
    <h2 className="text-3xl md:text-4xl font-bold mb-4">
      Resultados Comprovados na Transformação Digital
    </h2>
    <p className="text-xl text-muted-foreground">
      Números que demonstram o poder da nossa plataforma OCR
    </p>
  </div>
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
    <MetricsCard
      title="Documentos Digitalizados"
      value={metrics.pdfsLoaded.toLocaleString()}
      subtitle="Transformados este mês"
      trend="up"
      trendValue="+18% vs mês anterior"
      icon={<FileText className="w-6 h-6" />}
      delay={0}
    />
    <MetricsCard
      title="Dados Extraídos"
      value={(metrics.pdfsLoaded * 24.7).toFixed(0).toLocaleString()}
      subtitle="Campos de dados processados"
      trend="up"
      trendValue="+22% vs mês anterior"
      icon={<CheckCircle className="w-6 h-6" />}
      delay={100}
    />
    <MetricsCard
      title="Precisão do OCR"
      value={`${metrics.successRate.toFixed(1)}%`}
      subtitle="Taxa de reconhecimento"
      trend="up"
      trendValue="+1.2% vs mês anterior"
      icon={<TrendingUp className="w-6 h-6" />}
      delay={200}
    />
    <MetricsCard
      title="Horas Economizadas"
      value={metrics.timeSaved.toFixed(1)}
      subtitle="Por cliente, por mês"
      trend="up"
      trendValue="+15% vs mês anterior"
      icon={<Clock className="w-6 h-6" />}
      delay={300}
    />
  </div>
</section>

        <section className="py-20">
  <div className="text-center mb-16">
    <h2 className="text-3xl md:text-4xl font-bold mb-4">
      💬 Experiências de Transformação Digital
    </h2>
    <p className="text-xl text-muted-foreground">
      Como nossa plataforma OCR revolucionou processos em diferentes empresas
    </p>
  </div>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
    <Card className="relative border-border/50">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-primary text-primary" />
          ))}
        </div>
        <p className="text-muted-foreground mb-4">
          "A plataforma OCR do Alivee transformou completamente nosso fluxo de documentos. Digitalizamos mais de 10.000 documentos por mês com precisão impressionante. A extração de dados nos economiza cerca de 80 horas de trabalho manual mensalmente."
        </p>
        <div className="flex items-center">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
            <Users className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="font-semibold">Roberto Mendes</div>
            <div className="text-sm text-muted-foreground">Diretor de Escritório Contábil</div>
          </div>
        </div>
      </CardContent>
    </Card>

    <Card className="relative border-border/50">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-primary text-primary" />
          ))}
        </div>
        <p className="text-muted-foreground mb-4">
          "Implementamos a solução para processar nossos contratos e documentos fiscais. A capacidade de extrair dados específicos e integrar com nosso sistema ERP reduziu nossos erros em 95%. O ROI foi atingido em apenas 2 meses."
        </p>
        <div className="flex items-center">
          <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center mr-3">
            <Award className="w-5 h-5 text-secondary" />
          </div>
          <div>
            <div className="font-semibold">Patricia Lima</div>
            <div className="text-sm text-muted-foreground">Gerente de Operações</div>
          </div>
        </div>
      </CardContent>
    </Card>

    <Card className="relative border-border/50">
      <CardContent className="p-6">
        <div className="flex items-center mb-4">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-primary text-primary" />
          ))}
        </div>
        <p className="text-muted-foreground mb-4">
          "A tecnologia de reconhecimento de texto é impressionante. Conseguimos processar documentos de formatos variados que outras soluções não conseguiam. A geração automática de XML para o Domínio é apenas um dos muitos benefícios que experimentamos."
        </p>
        <div className="flex items-center">
          <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center mr-3">
            <Lock className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="font-semibold">Fernando Costa</div>
            <div className="text-sm text-muted-foreground">Sócio de Escritório Contábil</div>
          </div>
        </div>
      </CardContent>
    </Card>
  </div>
</section>

      </main>

      <section className="py-20">
  <Card className="bg-gradient-to-r from-primary/10 via-primary/5 to-secondary/10 border-border/50">
    <CardContent className="p-12 text-center">
      <h2 className="text-3xl md:text-4xl font-bold mb-4">
        Pronto para Revolucionar sua Gestão Documental?
      </h2>
      <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
        Transforme documentos físicos e digitais em dados estruturados com nossa plataforma OCR avançada
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button 
          variant="outline" 
          size="lg" 
          className="text-lg px-8 py-6"
          onClick={() => window.open('https://wa.me/5511976860267?text=Olá! Gostaria de agendar uma demonstração da plataforma OCR do Alivee, pode me ajudar?', '_blank')}
        >
          <MessageSquare className="w-5 h-5 mr-2" />
          Agendar Demonstração
        </Button>
        <Button 
          variant="outline" 
          size="lg" 
          className="text-lg px-8 py-6"
          onClick={() => window.open('https://wa.me/5511976860267?text=Olá! Gostaria de falar com um especialista em transformação digital do Alivee, pode me ajudar?', '_blank')}
        >
          <MessageSquare className="w-5 h-5 mr-2" />
          Falar com Especialista
        </Button>
      </div>
      <div className="flex items-center justify-center gap-6 mt-8 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-primary" />
          Teste gratuito por 14 dias
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-primary" />
          Suporte especializado
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-primary" />
          Integração facilitada
        </div>
      </div>
    </CardContent>
  </Card>
</section>

      {/* Footer */}
      <footer className="bg-background border-t border-border/50">
  <div className="container mx-auto px-6 py-12">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
      <div className="space-y-4">
        <h4 className="font-semibold text-lg">Alivee OCR</h4>
        <p className="text-muted-foreground text-sm">
          Plataforma avançada de OCR e processamento de documentos para transformação digital de empresas e escritórios de contabilidade.
        </p>
        <div className="flex items-center gap-4">
          <SupportTicket />
          <TicketManagement />
        </div>
      </div>
      
      <div className="space-y-4">
        <h5 className="font-semibold">Soluções</h5>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><a href="#" className="hover:text-foreground transition-colors">OCR para Documentos Fiscais</a></li>
          <li><a href="#" className="hover:text-foreground transition-colors">Processamento de Notas Fiscais</a></li>
          <li><a href="#" className="hover:text-foreground transition-colors">Gestão Documental</a></li>
          <li><a href="#" className="hover:text-foreground transition-colors">Extração de Dados</a></li>
        </ul>
      </div>
      
      <div className="space-y-4">
        <h5 className="font-semibold">Recursos</h5>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><a href="#" className="hover:text-foreground transition-colors">Tecnologia OCR</a></li>
          <li><a href="#" className="hover:text-foreground transition-colors">Integração com Domínio</a></li>
          <li><a href="#" className="hover:text-foreground transition-colors">API de Automação</a></li>
          <li><a href="#" className="hover:text-foreground transition-colors">Segurança de Dados</a></li>
        </ul>
      </div>
      
      <div className="space-y-4">
        <h5 className="font-semibold">Empresa</h5>
        <ul className="space-y-2 text-sm text-muted-foreground">
          <li><a href="#" className="hover:text-foreground transition-colors">Sobre Nós</a></li>
          <li><a href="#" className="hover:text-foreground transition-colors">Casos de Sucesso</a></li>
          <li><a href="#" className="hover:text-foreground transition-colors">Blog</a></li>
          <li><a href="#" className="hover:text-foreground transition-colors">Contato</a></li>
        </ul>
      </div>
    </div>
    
    <div className="border-t border-border/50 mt-12 pt-8 text-center">
      <p className="text-muted-foreground text-sm">
        © 2024 Alivee OCR. Todos os direitos reservados. Transformando documentos em inteligência empresarial.
      </p>
    </div>
  </div>
</footer>
    </div>
  );
};

export default Homepage;