import axios from 'axios';

const API_BASE = 'https://jsonplaceholder.typicode.com';

export const apiService = {
  fetchSuggestedJobs: async () => {
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      const response = await axios.get(`${API_BASE}/users`);
      return response.data.map(user => ({
        id: user.id,
        companyName: user.company.name,
        jobTitle: user.company.catchPhrase.split(' ').slice(0, 2).join(' ') + ' Developer',
        location: user.address.city
      }));
    } catch (error) {
      console.error("API GET Error:", error);
      throw new Error("Failed to fetch jobs from external API."); 
    }
  },

  logApplicationToExternalServer: async (applicationData) => {
    try {
      const response = await axios.post(`${API_BASE}/posts`, {
        title: applicationData.jobTitle,
        body: `Company: ${applicationData.companyName}`,
        userId: 1
      });
      return response.data;
    } catch (error) {
      console.error("API POST Error:", error);
      throw new Error("Failed to post application log to external server."); 
    }
  }
};