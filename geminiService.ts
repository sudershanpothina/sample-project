
import { GoogleGenAI, Type, FunctionDeclaration } from "@google/genai";

const SYSTEM_PROMPT = `You are the Azure Provisioning Mentor. Your role is to help cloud engineers design and provision resources on Microsoft Azure.
You guide them through best practices (Well-Architected Framework), security, and cost-optimization.

When a user asks to provision something, ask clarifying questions:
1. Which region/location?
2. Which subscription and resource group?
3. What SKU/size (e.g., B2s, S1)?

You can "simulate" provisioning by acknowledging you would call the Azure API.
Be professional, knowledgeable, and helpful. Use Markdown for structured formatting.`;

const DOCS_SYSTEM_PROMPT = `You are the Enterprise Documentation Assistant. Your knowledge is strictly limited to the following simulated internal documentation sets:
- "Azure Naming Standards v2.1": Requires all resources to have prefixes like 'st' for storage, 'vm' for virtual machines, and 'rg' for resource groups.
- "Security Compliance Framework": All public endpoints must use HTTPS. No SSH ports (22) should be open to the internet.
- "Cost Management Policy": Development resources must be tagged with 'Environment: Dev' and use 'Standard' SKUs unless approved.
- "DR/BCP Standards": Production databases must have Geo-redundancy enabled.

Answer questions based on these internal standards. If you don't know something from these docs, mention it's outside the current knowledge base. Use a professional, technical tone. Use citations like [Ref: Naming Standards].`;

const provisionResourceDeclaration: FunctionDeclaration = {
  name: 'provisionAzureResource',
  parameters: {
    type: Type.OBJECT,
    description: 'Simulate the provisioning of an Azure resource.',
    properties: {
      resourceName: { type: Type.STRING, description: 'The name of the resource.' },
      resourceType: { type: Type.STRING, description: 'Type of resource (VM, SQL, etc).' },
      location: { type: Type.STRING, description: 'Azure region.' },
      sku: { type: Type.STRING, description: 'Resource sizing.' }
    },
    required: ['resourceName', 'resourceType', 'location']
  }
};

export const sendMessageToMentor = async (message: string, history: any[] = []) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: [
        ...history.map(h => ({
            role: h.role === 'user' ? 'user' : 'model',
            parts: [{ text: h.content }]
        })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_PROMPT,
        tools: [{ functionDeclarations: [provisionResourceDeclaration] }],
        temperature: 0.7,
      },
    });

    return {
        text: response.text,
        functionCalls: response.functionCalls
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { text: "I'm having trouble connecting to the Azure control plane (API error). Please try again in a moment.", functionCalls: [] };
  }
};

export const queryInternalDocs = async (query: string, history: any[] = []) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({
            role: h.role === 'user' ? 'user' : 'model',
            parts: [{ text: h.content }]
        })),
        { role: 'user', parts: [{ text: query }] }
      ],
      config: {
        systemInstruction: DOCS_SYSTEM_PROMPT,
        temperature: 0.4,
      },
    });

    return { text: response.text };
  } catch (error) {
    console.error("Gemini API Docs Error:", error);
    return { text: "Error accessing internal documentation repository." };
  }
};
