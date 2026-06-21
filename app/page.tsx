"use client";

import { useState, useEffect } from 'react';
import { supabase } from './supabase';

export default function SaasDashboard() {
  const [activeTab, setActiveTab] = useState<string>('keywords');
  const [keywords, setKeywords] = useState<any[]>([]);
  const [articles, setArticles] = useState<any[]>([]);
  const [traffic, setTraffic] = useState<any[]>([]);
  const [newKeyword, setNewKeyword] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const { data: kwData } = await supabase.from('keywords').select('*');
    const { data: artData } = await supabase.from('articles').select('*');
    const { data: trafData } = await supabase.from('traffic').select('*');
    
    if (kwData) setKeywords(kwData);
    if (artData) setArticles(artData);
    if (trafData) setTraffic(trafData);
  }

  async function addKeyword() {
    if (!newKeyword) return;
    await supabase.from('keywords').insert([{ word: newKeyword, search_volume: 500, status: 'A rédiger' }]);
    setNewKeyword('');
    fetchData();
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <nav className="flex space-x-4 mb-8">
        <button onClick={() => setActiveTab('keywords')} className="bg-white p-2 rounded shadow">🔑 Mots-clés</button>
        <button onClick={() => setActiveTab('articles')} className="bg-white p-2 rounded shadow">📝 Articles</button>
        <button onClick={() => setActiveTab('traffic')} className="bg-white p-2 rounded shadow">🚀 Trafic</button>
      </nav>

      <div className="bg-white p-6 rounded shadow">
        {activeTab === 'keywords' && (
          <div>
            <input value={newKeyword} onChange={(e) => setNewKeyword(e.target.value)} className="border p-2" placeholder="Nouveau mot-clé" />
            <button onClick={addKeyword} className="bg-blue-600 text-white p-2 ml-2">Ajouter</button>
            <ul className="mt-4">{keywords.map(k => <li key={k.id}>{k.word} - {k.status}</li>)}</ul>
          </div>
        )}
        {activeTab === 'articles' && (
          <ul>{articles.map(a => <li key={a.id}>{a.title} ({a.site})</li>)}</ul>
        )}
        {activeTab === 'traffic' && (
          <ul>{traffic.map(t => <li key={t.id}>{t.query} : {t.visits} visites</li>)}</ul>
        )}
      </div>
    </div>
  );
}