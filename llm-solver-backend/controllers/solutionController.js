// controllers/solutionController.js

class SolutionController {
  
  constructor() {
    // In-memory storage for solved problems (for demo purposes)
    // In production, this would be a database
    this.solutionHistory = [];
  }
  
  // ============================================
  // STORE SOLUTION IN HISTORY
  // ============================================
  storeSolution(problemId, solution) {
    const entry = {
      problemId: problemId,
      solution: solution.toJSON(),
      solvedAt: new Date(),
      id: `sol_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    };
    
    this.solutionHistory.push(entry);
    
    // Keep only last 100 solutions to prevent memory overflow
    if (this.solutionHistory.length > 100) {
      this.solutionHistory.shift();
    }
    
    return entry;
  }
  
  // ============================================
  // GET SOLUTION BY ID
  // ============================================
  async getSolutionById(req, res) {
    try {
      const { id } = req.params;
      
      console.log(`🔍 Searching for solution: ${id}`);
      
      // Find solution in history
      const solutionEntry = this.solutionHistory.find(
        entry => entry.id === id || entry.problemId === id
      );
      
      if (!solutionEntry) {
        return res.status(404).json({
          success: false,
          error: 'Solution not found',
          message: `No solution found with ID: ${id}`
        });
      }
      
      console.log('✅ Solution found');
      
      res.status(200).json({
        success: true,
        solution: solutionEntry
      });
      
    } catch (error) {
      console.error('❌ Error getting solution:', error.message);
      
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
  
  // ============================================
  // GET ALL SOLUTIONS (HISTORY)
  // ============================================
  async getAllSolutions(req, res) {
    try {
      const { limit = 10, offset = 0 } = req.query;
      
      console.log(`📋 Fetching solutions (limit: ${limit}, offset: ${offset})`);
      
      // Get paginated results
      const start = parseInt(offset);
      const end = start + parseInt(limit);
      const paginatedSolutions = this.solutionHistory
        .slice()
        .reverse() // Most recent first
        .slice(start, end);
      
      res.status(200).json({
        success: true,
        total: this.solutionHistory.length,
        count: paginatedSolutions.length,
        limit: parseInt(limit),
        offset: parseInt(offset),
        solutions: paginatedSolutions
      });
      
    } catch (error) {
      console.error('❌ Error getting solutions:', error.message);
      
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
  
  // ============================================
  // EXPORT SOLUTION AS JSON
  // ============================================
  async exportSolution(req, res) {
    try {
      const { id } = req.params;
      
      console.log(`📤 Exporting solution: ${id}`);
      
      const solutionEntry = this.solutionHistory.find(
        entry => entry.id === id || entry.problemId === id
      );
      
      if (!solutionEntry) {
        return res.status(404).json({
          success: false,
          error: 'Solution not found'
        });
      }
      
      // Set headers for file download
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Content-Disposition', `attachment; filename=solution_${id}.json`);
      
      res.status(200).json({
        exported: true,
        exportedAt: new Date(),
        data: solutionEntry
      });
      
    } catch (error) {
      console.error('❌ Error exporting solution:', error.message);
      
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
  
  // ============================================
  // GET SOLUTIONS BY PROBLEM TYPE
  // ============================================
  async getSolutionsByType(req, res) {
    try {
      const { type } = req.params;
      
      console.log(`🔍 Filtering solutions by type: ${type}`);
      
      const filteredSolutions = this.solutionHistory.filter(entry => {
        // Assuming we store problem type in solution
        return entry.solution && entry.solution.problemType === type;
      });
      
      res.status(200).json({
        success: true,
        type: type,
        count: filteredSolutions.length,
        solutions: filteredSolutions
      });
      
    } catch (error) {
      console.error('❌ Error filtering solutions:', error.message);
      
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
  
  // ============================================
  // DELETE SOLUTION FROM HISTORY
  // ============================================
  async deleteSolution(req, res) {
    try {
      const { id } = req.params;
      
      console.log(`🗑️ Deleting solution: ${id}`);
      
      const initialLength = this.solutionHistory.length;
      
      this.solutionHistory = this.solutionHistory.filter(
        entry => entry.id !== id && entry.problemId !== id
      );
      
      const deleted = initialLength > this.solutionHistory.length;
      
      if (!deleted) {
        return res.status(404).json({
          success: false,
          error: 'Solution not found'
        });
      }
      
      console.log('✅ Solution deleted');
      
      res.status(200).json({
        success: true,
        message: 'Solution deleted successfully'
      });
      
    } catch (error) {
      console.error('❌ Error deleting solution:', error.message);
      
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
  
  // ============================================
  // CLEAR ALL HISTORY
  // ============================================
  async clearHistory(req, res) {
    try {
      const count = this.solutionHistory.length;
      
      console.log(`🗑️ Clearing ${count} solutions from history`);
      
      this.solutionHistory = [];
      
      console.log('✅ History cleared');
      
      res.status(200).json({
        success: true,
        message: 'History cleared successfully',
        deletedCount: count
      });
      
    } catch (error) {
      console.error('❌ Error clearing history:', error.message);
      
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
  
  // ============================================
  // GET STATISTICS
  // ============================================
  async getStatistics(req, res) {
    try {
      console.log('📊 Generating statistics');
      
      const totalSolutions = this.solutionHistory.length;
      
      // Count by problem type (if stored)
      const typeCount = {};
      this.solutionHistory.forEach(entry => {
        const type = entry.solution?.problemType || 'unknown';
        typeCount[type] = (typeCount[type] || 0) + 1;
      });
      
      // Get most recent solutions
      const recentSolutions = this.solutionHistory
        .slice()
        .reverse()
        .slice(0, 5)
        .map(entry => ({
          id: entry.id,
          problemId: entry.problemId,
          solvedAt: entry.solvedAt
        }));
      
      res.status(200).json({
        success: true,
        statistics: {
          totalSolutions: totalSolutions,
          solutionsByType: typeCount,
          recentSolutions: recentSolutions,
          oldestSolution: this.solutionHistory[0]?.solvedAt || null,
          newestSolution: this.solutionHistory[totalSolutions - 1]?.solvedAt || null
        }
      });
      
    } catch (error) {
      console.error('❌ Error generating statistics:', error.message);
      
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
  
  // ============================================
  // HEALTH CHECK
  // ============================================
  async healthCheck(req, res) {
    res.status(200).json({
      success: true,
      message: 'Solution Controller is working',
      historyCount: this.solutionHistory.length
    });
  }
}

// Export singleton instance
module.exports = new SolutionController();