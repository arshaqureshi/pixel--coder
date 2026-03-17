const PYTHON_API = 'http://127.0.0.1:5001/api';

const pythonService = {
  async saveProgress(supabaseUid: string, email: string, language: string, exerciseId: string, xp: number) {
    try {
      const response = await fetch(`${PYTHON_API}/save-progress`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
  supabase_uid: supabaseUid,  // Send Supabase UUID
  email: email,               // Send email separately
  language,
  exerciseId,
  xp,
  timestamp: new Date().toISOString()
}) 
      });
      
      const data = await response.json();
      console.log('✅ Saved to Python backend:', data);
      return data;
    } catch (error) {
      console.log('⚠️ Could not save to Python backend:', error);
      localStorage.setItem(`progress_${exerciseId}`, 'completed');
      return { success: false, error: 'Using localStorage fallback' };
    }
  },

  async getUser(userId: number) {
    try {
      const response = await fetch(`${PYTHON_API}/users`);
      const data = await response.json();
      return data;
    } catch (error) {
      console.log('⚠️ Could not connect to Python backend');
      return null;
    }
  },

  
      async getCompletedLessons(userEmail: string) {
    try {
      // Clean email - remove any trailing :number
      const cleanEmail = userEmail.split(':')[0];
      console.log(`🔍 Cleaning email: "${userEmail}" → "${cleanEmail}"`);
      
      const response = await fetch(`${PYTHON_API}/get-progress/${cleanEmail}`);
      
      // Check if response is OK (200) or 404
      if (!response.ok) {
        if (response.status === 404) {
          console.log('👤 New user, no progress yet');
          return [];  // Return empty array for new users
        }
        throw new Error(`HTTP error: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        console.log('✅ Fetched completed lessons:', data.completed_lessons);
        return data.completed_lessons || [];
      }
      return [];
    } catch (error) {
      console.log('⚠️ Could not fetch completed lessons:', error);
      return [];
    }
  }
};

export default pythonService;
