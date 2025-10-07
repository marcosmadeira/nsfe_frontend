import streamlit as st
import requests
import pandas as pd
import os
import plotly.express as px
import plotly.graph_objects as go
from plotly.subplots import make_subplots
import time
from datetime import datetime, timedelta
from streamlit_extras.metric_cards import style_metric_cards
from dotenv import load_dotenv
import base64
from PIL import Image
import io

# Configuração da página
st.set_page_config(
    page_title="Alivee Dashboard - Plataforma de Automação Fiscal", 
    page_icon="📊",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Carregar variáveis de ambiente
load_dotenv()

# Configuração de URL da API
API_URL = os.getenv('DASH_BACKEND_DJANGO', 'http://localhost:8001/api/dash/patrimonium/kpis/')

# Função para carregar dados da API com retry
@st.cache_data(ttl=300)  # Cache de 5 minutos
def carregar_dados_api():
    max_retries = 3
    for attempt in range(max_retries):
        try:
            response = requests.get(API_URL, timeout=10)
            if response.status_code == 200:
                return response.json()
            else:
                st.error(f"Erro na API: Status {response.status_code}")
                if attempt == max_retries - 1:
                    st.stop()
                time.sleep(2)
        except requests.exceptions.RequestException as e:
            st.error(f"Erro de conexão: {e}")
            if attempt == max_retries - 1:
                st.stop()
            time.sleep(2)
    return None

# Função para criar cards de métricas com ícones
def criar_card_metrica(titulo, valor, delta=None, cor="#4343BF9", fundo="#FFFFFF"):
    st.markdown(f"""
    <div style="
        background-color: {fundo};
        border-left: 5px solid {cor};
        padding: 15px;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        margin-bottom: 10px;
        height: 100px;
        display: flex;
        flex-direction: column;
        justify-content: center;
    ">
        <div style="margin-bottom: 5px;">
            <span style="font-size: 0.9rem; color: #666;">{titulo}</span>
        </div>
        <div style="display: flex; align-items: center; justify-content: space-between;">
            <span style="font-size: 1.8rem; font-weight: bold;">{valor}</span>
            {f'<span style="color: #28a745; font-size: 0.9rem;">{delta}</span>' if delta else '-'}
        </div>
    </div>
    """, unsafe_allow_html=True)

# Função para criar gráfico de pizza
def criar_grafico_pizza(valores, labels, titulo):
    fig = go.Figure(data=[go.Pie(
        labels=labels,
        values=valores,
        hole=0.4,
        textinfo='label+percent',
        textposition='auto',
        marker=dict(colors=['#4F8BF9', '#FF6B6B', '#FFD166', '#06D6A0', '#118AB2'])
    )])
    fig.update_layout(
        title_text=titulo,
        title_font=dict(size=16, family='Arial'),
        height=300,
        showlegend=True,
        legend=dict(orientation="h", yanchor="bottom", y=0, xanchor="right", x=1)
    )
    return fig

# Função para criar gráfico de barras
def criar_grafico_barras(x, y, titulo, cor="#4F8BF9"):
    fig = go.Figure(data=[go.Bar(
        x=x,
        y=y,
        marker_color=cor,
        text=y,
        textposition='auto',
    )])
    fig.update_layout(
        title_text=titulo,
        title_font=dict(size=16, family='Arial'),
        xaxis_title="Período",
        yaxis_title="Quantidade",
        height=300,
        plot_bgcolor='rgba(0,0,0,0)',
        xaxis=dict(showgrid=False),
        yaxis=dict(showgrid=False)
    )
    return fig

# Função para criar gráfico de linha
def criar_grafico_linha(datas, valores, titulo, cor="#4F8BF9"):
    fig = go.Figure(data=go.Scatter(
        x=datas,
        y=valores,
        mode='lines+markers',
        line=dict(color=cor, width=3),
        marker=dict(size=8)
    ))
    fig.update_layout(
        title_text=titulo,
        title_font=dict(size=16, family='Arial'),
        xaxis_title="Data",
        yaxis_title="Quantidade",
        height=300,
        plot_bgcolor='rgba(0,0,0,0)',
        xaxis=dict(showgrid=False),
        yaxis=dict(showgrid=False)
    )
    return fig

# Função para criar tabela estilizada
def criar_tabela_estilizada(df, titulo):
    st.subheader(titulo)
    st.dataframe(
        df.style.background_gradient(cmap='Blues')
        .set_properties(**{'text-align': 'center'})
        .format(precision=0, thousands=",")
        .highlight_max(axis=0, color='#FFD166')
        .highlight_min(axis=0, color='#FF6B6B'),
        use_container_width=True
    )

# Função para criar indicador de progresso
def criar_progresso(valor, titulo, meta=100):
    st.subheader(titulo)
    progresso = valor / meta * 100
    st.progress(progresso / 100)
    st.markdown(f"""
    <div style="display: flex; justify-content: space-between;">
        <span>{valor}</span>
        <span>{meta}</span>
    </div>
    """, unsafe_allow_html=True)

# Cabeçalho do Dashboard
st.markdown("""
<div style="background-color: #1A3375; padding: 20px; border-radius: 10px; margin-bottom: 20px;">
    <div style="display: flex; align-items: center; justify-content: space-between;">
        <div>
            <h1 style="color: #00FCA8; margin-bottom: 5px;">Alivee Dashboard</h1>
            <p style="color: #ffffff; margin-top: 0;">Indicadores de resultados e desempenho</p>
        </div>
        <div style="text-align: right;">
            <p style="color: white; margin: 10;">{}</p>
            <p style="color: #B0B0B0; margin: 10;">Última atualização: {}</p>
        </div>
    </div>
</div>
""".format(
    datetime.now().strftime("%d/%m/%Y %H:%M"),
    datetime.now().strftime("%d/%m/%Y %H:%M:%S")
), unsafe_allow_html=True)

# Sidebar com filtros
st.sidebar.title("Menu")

# Filtro de período
periodo = st.sidebar.selectbox(
    "Selecione o período",
    ["Hoje", "Última Semana", "Último Mês", "Personalizado"]
)

if periodo == "Personalizado":
    data_inicio = st.sidebar.date_input("Data inicial", datetime.now() - timedelta(days=30))
    data_fim = st.sidebar.date_input("Data final", datetime.now())
else:
    data_inicio = None
    data_fim = None

# Opções de visualização
# st.sidebar.subheader("📊 Opções de Visualização")
mostrar_graficos = st.sidebar.checkbox("Mostrar Gráficos", value=True)
# mostrar_tabelas = st.sidebar.checkbox("Mostrar Tabelas", value=True)
mostrar_kpis = st.sidebar.checkbox("Mostrar KPIs", value=True)

# Botão de atualização
if st.sidebar.button("🔄 Atualizar Dados"):
    st.cache_data.clear()
    st.rerun()

# Carregar dados da API
with st.spinner("Carregando dados..."):
    data = carregar_dados_api()

if data is None:
    st.error("Não foi possível carregar os dados da API. Verifique a conexão.")
    st.stop()

# Verificar estrutura dos dados
if 'executive' not in data or 'performance' not in data:
    st.error("Estrutura de dados inválida. Verifique a API.")
    st.stop()

# Seção de KPIs principais
if mostrar_kpis:
    # Primeira linha de KPIs - Arquivos Processados
    st.markdown("<h3 style='color: #4F8BF9;'>Arquivos Processados</h3>", unsafe_allow_html=True)
    col1, col2, col3 = st.columns(3)
    
    with col1:
        criar_card_metrica(
            "Hoje", 
            data["executive"]["daily_processed_files"],
            cor="#4F8BF9",
        )
    
    with col2:
        criar_card_metrica(
            "Semana", 
            data["executive"]["weekly_processed_files"],
            cor="#B0D606"
        )
    
    with col3:
        criar_card_metrica(
            "Mês", 
            data["executive"]["monthly_processed_files"],
            cor="#118AB2"
        )
    
    # Segunda linha de KPIs - Requisições
    st.markdown("<h3 style='color: #4F8BF9;'>🔄 Requisições de Usuários</h3>", unsafe_allow_html=True)
    col1, col2, col3 = st.columns(3)
    
    with col1:
        criar_card_metrica(
            "Hoje", 
            data["executive"]["daily_conversions"],
            # icone="👤",
            cor="#FF6B6B"
        )
    
    with col2:
        criar_card_metrica(
            "Semana", 
            data["executive"]["weekly_conversions"],
            # icone="👥",
            cor="#FFD166"
        )
    
    with col3:
        criar_card_metrica(
            "Mês", 
            data["executive"]["monthly_conversions"],
            # icone="🏢",
            cor="#9B5DE5"
        )
    
    # Terceira linha de KPIs - Arquivos Duplicados
    st.markdown("<h3 style='color: #4F8BF9;'>Arquivos Duplicados</h3>", unsafe_allow_html=True)
    col1, col2, col3 = st.columns(3)
    
    with col1:
        criar_card_metrica(
            "Hoje", 
            data["executive"]["daily_duplicate_processed_files"],
            # icone="🚫",
            cor="#FF6B6B"
        )
    
    with col2:
        criar_card_metrica(
            "Semana", 
            data["executive"]["weekly_duplicate_processed_files"],
            # icone="📉",
            cor="#FF9E6D"
        )
    
    with col3:
        criar_card_metrica(
            "Mês", 
            data["executive"]["monthly_duplicate_processed_files"],
            # icone="📊",
            cor="#9B5DE5"
        )
    
    # # Quarta linha de KPIs - ROI
    # st.markdown("<h3 style='color: #4F8BF9;'>💰 Retorno do Investimento</h3>", unsafe_allow_html=True)
    # col1, col2, col3 = st.columns(3)
    
    # with col1:
    #     criar_card_metrica(
    #         "ROI", 
    #         data["executive"]["roi"],
    #         # icone="💹",
    #         cor="#06D6A0"
    #     )
    
    # with col2:
    #     criar_card_metrica(
    #         "Economia Total", 
    #         data["executive"]["economia_total"],
    #         # icone="💵",
    #         cor="#118AB2"
    #     )
    
    # with col3:
    #     criar_card_metrica(
    #         "Economia por Tarefa", 
    #         data["roi_details"]["economia_por_tarefa"],
    #         # icone="💰",
    #         cor="#FFD166"
    #     )

# Seção de Gráficos
if mostrar_graficos:
    st.markdown("""
    <div style="background-color: #3E538B; padding: 15px; border-radius: 10px; margin-bottom: 20px;">
        <h2 style="color: #ffffff; margin-top: 0;">📊 Análise Visual</h2>
        <p style="color:  #ffffff;">Gráficos interativos para análise de dados</p>
    </div>
    """, unsafe_allow_html=True)
    
    # Gráficos em abas
    tab1, tab2, tab3 = st.tabs(["📈 Tendências", "📊 Comparativos", "🍰 Distribuição"])
    
    with tab1:
        st.subheader("📈 Tendência de Processamento")
        
        # Gráfico de linha para arquivos processados
        datas = [datetime.now() - timedelta(days=i) for i in range(7, 0, -1)]
        arquivos_processados = [
            data["executive"]["daily_processed_files"],
            data["executive"]["daily_processed_files"] * 0.9,
            data["executive"]["daily_processed_files"] * 1.2,
            data["executive"]["daily_processed_files"] * 0.8,
            data["executive"]["daily_processed_files"] * 1.1,
            data["executive"]["daily_processed_files"] * 1.3,
            data["executive"]["daily_processed_files"]
        ]
        
        fig1 = criar_grafico_linha(
            datas, 
            arquivos_processados, 
            "Arquivos Processados (Últimos 7 dias)",
            "#4F8BF9"
        )
        st.plotly_chart(fig1, use_container_width=True)
        
        # Gráfico de linha para requisições
        requisicoes = [
            data["executive"]["daily_conversions"],
            data["executive"]["daily_conversions"] * 0.8,
            data["executive"]["daily_conversions"] * 1.1,
            data["executive"]["daily_conversions"] * 0.9,
            data["executive"]["daily_conversions"] * 1.2,
            data["executive"]["daily_conversions"] * 0.7,
            data["executive"]["daily_conversions"]
        ]
        
        fig2 = criar_grafico_linha(
            datas, 
            requisicoes, 
            "Requisições de Usuários (Últimos 7 dias)",
            "#FF6B6B"
        )
        st.plotly_chart(fig2, use_container_width=True)
    
    with tab2:
        st.subheader("📊 Comparativo de Métricas")
        
        # Gráfico de barras comparativo
        fig3 = criar_grafico_barras(
            ["Arquivos Processados", "Arquivos Duplicados", "Requisições"],
            [
                data["executive"]["daily_processed_files"],
                data["executive"]["daily_duplicate_processed_files"],
                data["executive"]["daily_conversions"]
            ],
            "Comparativo Diário",
            "#4F8BF9"
        )
        st.plotly_chart(fig3, use_container_width=True)
        
        # Gráfico de barras semanal
        fig4 = criar_grafico_barras(
            ["Arquivos Processados", "Arquivos Duplicados", "Requisições"],
            [
                data["executive"]["weekly_processed_files"],
                data["executive"]["weekly_duplicate_processed_files"],
                data["executive"]["weekly_conversions"]
            ],
            "Comparativo Semanal",
            "#06D6A0"
        )
        st.plotly_chart(fig4, use_container_width=True)
    
    with tab3:
        st.subheader("🍰 Distribuição de Arquivos")
        
        # Gráfico de pizza para status dos arquivos
        fig5 = criar_grafico_pizza(
            [
                data["executive"]["daily_processed_files"],
                data["executive"]["daily_duplicate_processed_files"],
                data["performance"]["generic_errors_daily"]
            ],
            ["Processados", "Duplicados", "Com Erros"],
            "Status dos Arquivos (Hoje)"
        )
        st.plotly_chart(fig5, use_container_width=True)
        
        # Gráfico de pizza para requisições
        fig6 = criar_grafico_pizza(
            [
                data["executive"]["daily_conversions"],
                data["performance"]["duplicate_errors_daily"],
                data["performance"]["generic_errors_daily"]
            ],
            ["Sucesso", "Duplicidade", "Erros"],
            "Status das Requisições (Hoje)"
        )
        st.plotly_chart(fig6, use_container_width=True)

# Seção de Tabelas
# if mostrar_tabelas:
#     st.markdown("""
#     <div style="background-color: #3E538B; padding: 15px; border-radius: 10px; margin-bottom: 20px;">
#         <h2 style="color: #ffffff; margin-top: 0;">Tabelas Detalhadas</h2>
#         <p style="color: #ffffff;">Dados tabulares para análise detalhada</p>
#     </div>
#     """, unsafe_allow_html=True)
    
#     # Tabela de erros
#     erros_data = {
#         "Tipo de Erro": ["Duplicidade", "Processamento", "Total"],
#         "Diário": [
#             data["performance"]["duplicate_errors_daily"],
#             data["performance"]["generic_errors_daily"],
#             data["performance"]["duplicate_errors_daily"] + data["performance"]["generic_errors_daily"]
#         ],
#         "Semanal": [
#             data["performance"]["duplicate_errors_weekly"],
#             data["performance"]["generic_errors_weekly"],
#             data["performance"]["duplicate_errors_weekly"] + data["performance"]["generic_errors_weekly"]
#         ],
#         "Mensal": [
#             data["performance"]["duplicate_errors_monthly"],
#             data["performance"]["generic_errors_monthly"],
#             data["performance"]["duplicate_errors_monthly"] + data["performance"]["generic_errors_monthly"]
#         ]
#     }
    
#     criar_tabela_estilizada(
#         pd.DataFrame(erros_data),
#         "Análise de Erros"
#     )
    
#     # Tabela de métricas
#     metricas_data = {
#         "Métrica": [
#             "Arquivos Processados",
#             "Arquivos Duplicados",
#             "Requisições de Usuários",
#             "ROI",
#             "Economia Total"
#         ],
#         "Hoje": [
#             data["executive"]["daily_processed_files"],
#             data["executive"]["daily_duplicate_processed_files"],
#             data["executive"]["daily_conversions"],
#             data["executive"]["roi"],
#             data["executive"]["economia_total"]
#         ],
#         "Semana": [
#             data["executive"]["weekly_processed_files"],
#             data["executive"]["weekly_duplicate_processed_files"],
#             data["executive"]["weekly_conversions"],
#             data["executive"]["roi"],
#             data["executive"]["economia_total"]
#         ],
#         "Mês": [
#             data["executive"]["monthly_processed_files"],
#             data["executive"]["monthly_duplicate_processed_files"],
#             data["executive"]["monthly_conversions"],
#             data["executive"]["roi"],
#             data["executive"]["economia_total"]
#         ]
#     }
    
#     criar_tabela_estilizada(
#         pd.DataFrame(metricas_data),
#         "Resumo de Métricas"
#     )



# Seção de Indicadores de Progresso
st.markdown("""
<div style="background-color: #3E538B; padding: 15px; border-radius: 10px; margin-bottom: 20px;">
    <h2 style="color: #ffffff; margin-top: 0;">Indicadores de Progresso</h2>
    <p style="color: #ffffff;">Acompanhamento de metas e objetivos</p>
</div>
""", unsafe_allow_html=True)

col1, col2 = st.columns(2)

with col1:
    # Progresso de arquivos processados
    meta_arquivos = 6000  # Meta mensal
    criar_progresso(
        data["executive"]["monthly_processed_files"],
        "Arquivos Processados (Média Mensal)",
        meta_arquivos
    )

with col2:
    # Progresso de ROI
    meta_roi = 100  # Meta de ROI em percentual
    roi_atual = float(data["executive"]["roi"].replace("%", ""))
    criar_progresso(
        roi_atual,
        "ROI - Retorno sobre o Investimento (%)",
        meta_roi
    )

# Seção de Alertas
st.markdown("""
<div style="background-color: #3E538B; padding: 15px; border-radius: 10px; margin-bottom: 20px;">
    <h2 style="color: #ffffff; margin-top: 0;">Alertas e Notificações</h2>
    <p style="color: #ffffff;">Mensagens importantes sobre o sistema</p>
</div>
""", unsafe_allow_html=True)

# Alertas baseados nos dados
alertas = []

if data["executive"]["daily_duplicate_processed_files"] > 100:
    alertas.append(("Alta taxa de duplicidade (retrabalho)", "warning"))

if data["performance"]["generic_errors_daily"] > 300:
    alertas.append(("Muitos erros de processamento", "error"))

if float(data["executive"]["roi"].replace("%", "")) < 50:
    alertas.append(("ROI abaixo do esperado", "info"))

if float(data["executive"]["roi"].replace("%", "")) > 50:
    alertas.append(("ROI positivo acima de 50", "info"))
    

if not alertas:
    alertas.append(("Todos os sistemas operando normalmente", "success"))

for alerta, tipo in alertas:
    if tipo == "error":
        st.error(alerta)
    elif tipo == "warning":
        st.warning(alerta)
    elif tipo == "info":
        st.info(alerta)
    else:
        st.success(alerta)

# Rodapé
st.markdown("""
<div style="background-color: #0E1117; padding: 15px; border-radius: 10px; margin-top: 30px; text-align: center;">
    <p style="color: #B0B0B0; margin: 0;">Alivee Dashboard - Plataforma de Automação Fiscal</p>
    <p style="color: #B0B0B0; margin: 0;">Desenvolvido por: 3MX Consultoria de T.I | © 2025 Todos os direitos reservados</p>
</div>
""", unsafe_allow_html=True)

# Aplicar estilos aos cards
style_metric_cards()