import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode'; // Importa a biblioteca

// ... (seu array de curiosities continua o mesmo) ...
const curiosities = [
    {
        id: 1,
        fact: 'A famosa metanfetamina azul ("blue sky") usada na série era, na verdade, um doce de açúcar cristal (rock candy) com corante azul.',
        image: 'p6090_column_grid_12.webp' 
    },
    {
        id: 2,
        fact: 'A icônica cena em que Walter White joga a pizza no telhado foi gravada no primeiro take. A perfeição foi acidental!',
        image: 'breakingbadtumblr.gif'
    },
    {
        id: 3,
        fact: 'Bryan Cranston (Walter) e Aaron Paul (Jesse) fizeram tatuagens para comemorar o fim da série. Cranston tatuou o logo "BrBa" em seu dedo.',
        image: 'bryan-cranston-showing-off-his-elemental-brba-tattoo-on-v0-5eo9ml9y4ffc1.jpg'
    }
];

// --- NOVO: Conteúdo explicativo para o Dashboard ---
const explanations = [
    {
        title: "4. O Retorno (Frontend - Callback)",
        text: "O backend nos redireciona para a rota '/auth/callback' no React, passando um Token (JWT) na URL. Esse componente apenas pega o token, o salva no seu navegador (localStorage) e te move para este Dashboard."
    },
    {
        title: "5. O Token JWT",
        text: "O JWT é um 'passaporte' digital. Dentro dele, de forma segura, o backend incluiu seu ID e seu nome. É assim que sabemos quem você é sem precisar de senha!"
    },
    {
        title: "6. Acesso Concedido!",
        text: "Agora você está em uma rota protegida. Só é possível chegar aqui com um JWT válido. A aplicação pode ler o nome de dentro do token e exibi-lo na tela, como fizemos com o seu!"
    }
];

const Dashboard = () => {
    const navigate = useNavigate();
    // --- NOVO: Estado para guardar o nome do usuário ---
    const [userName, setUserName] = useState('');

    // --- NOVO: useEffect para ler o token quando a página carrega ---
    const handleLogout = useCallback(() => {
        localStorage.removeItem('jwt_token');
        navigate('/');
    }, [navigate]);

    useEffect(() => {
        const token = localStorage.getItem('jwt_token');
        if (token) {
            try {
                const decodedToken = jwtDecode(token);
                setUserName(decodedToken.name); // Pega o nome de dentro do token
            } catch (error) {
                console.error("Erro ao decodificar o token:", error);
                handleLogout(); // Se o token for inválido, faz logout
            }
        }
    }, [handleLogout]);

    return (
        <div className="relative min-h-screen bg-gray-900 overflow-y-auto">
            {/* GIF de Fundo */}
            <div
                className="absolute inset-0 w-full h-full bg-cover bg-center opacity-20"
                style={{ backgroundImage: `url('/giphy.gif')` }}
            />
            
            {/* Conteúdo Central */}
            <div className="relative z-10 flex flex-col items-center justify-center p-4 sm:p-8">
                
                {/* Card Principal de Boas-Vindas */}
                <div className="w-full max-w-2xl p-8 mb-8 bg-gray-800/70 border border-gray-700 rounded-lg shadow-xl text-center backdrop-blur-sm">
                    <h1 className="text-4xl font-bold text-green-400 mb-2 font-breakingbad">
                        Welcome to the Lab
                    </h1>
                    <p className="text-gray-300 mb-2">"Say my name."</p>
                    
                    {/* --- NOVO: Mostra o nome do usuário aqui --- */}
                    {userName && (
                         <p className="text-2xl text-white font-bold mb-6">{userName}</p>
                    )}

                    <div className="text-left bg-gray-900 p-4 rounded-md">
                        <p className="font-bold">Você foi autenticado com sucesso!</p>
                        <p className="mt-2 text-sm text-gray-400">
                            O token JWT foi salvo no seu navegador. Agora, para cada requisição a uma rota protegida da API, você o enviaria no cabeçalho `Authorization`.
                        </p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="w-full px-4 py-3 mt-6 font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors duration-300"
                    >
                        Logout
                    </button>
                </div>

                {/* --- NOVO: Seção Explicativa do Dashboard --- */}
                <div className="w-full max-w-2xl">
                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                        {explanations.map((item) => (
                             <div key={item.title} className="bg-gray-800/70 border border-gray-700 rounded-lg p-4 backdrop-blur-sm">
                                <h3 className="font-bold text-green-400 mb-2">{item.title}</h3>
                                <p className="text-gray-300 text-sm">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Seção de Curiosidades */}
                <div className="w-full max-w-2xl">
                    <h2 className="text-2xl font-bold text-green-400 mb-4 font-breakingbad text-center">Curiosidades</h2>
                    <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
                        {curiosities.map((item) => (
                            <div key={item.id} className="bg-gray-800/70 border border-gray-700 rounded-lg overflow-hidden backdrop-blur-sm">
                                <img 
                                    src={`/${item.image}`} 
                                    alt={`Curiosidade sobre ${item.id}`} 
                                    className="w-full h-48 object-cover"
                                />
                                <div className="p-4">
                                    <p className="text-gray-300">{item.fact}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Dashboard;