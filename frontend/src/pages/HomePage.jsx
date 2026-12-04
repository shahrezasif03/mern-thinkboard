import { useState,useEffect } from 'react'
import Navbar from '../components/Navbar'
import RateLimitedUI from '../components/RateLimitUI'
import api from '../libs/axios'
import { toast } from 'react-hot-toast';
import NoteCard from '../components/NoteCard'
import NotesNotFound from '../components/NotesNotFound';
import { Loader2Icon } from 'lucide-react';

const HomePage = () => {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotes = async () => {
      try {
        const res = await api.get('/notes');
        const data = res.data;
        setNotes(data);
        setIsRateLimited(false);
        console.log('Fetched notes:', data);
      } catch (error) {
        console.error('Error fetching notes:', error);
        if (error.response && error.response.status === 429) {
          setIsRateLimited(true);
        }
        else{
          toast.error('Error fetching notes. Please try again later.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  },[]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3" role="status">
        <Loader2Icon className="size-10 animate-spin text-primary" />
        <span className="text-primary">Loading notes...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen">

      <Navbar />

      {isRateLimited && <RateLimitedUI />}

      <div className="max-w-6xl mx-auto p-4 mt-6">
        {notes.length === 0 && !isRateLimited && <NotesNotFound />}

        {notes.length > 0 && !isRateLimited && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard key={note._id} note={note} setNotes={setNotes} />
            ))}
          </div>  
        )}
      </div>

    </div>
  )
}

export default HomePage
