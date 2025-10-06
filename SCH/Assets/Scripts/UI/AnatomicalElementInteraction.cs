using UnityEngine;

public class AnatomicalElementInteraction : MonoBehaviour
{
    private Renderer elementRenderer;
    private Material[] materials;
    private Color[] originalColors;

    private Color highlightColor = Color.red;

    void Start()
    {
        elementRenderer = GetComponent<Renderer>();

        // recup tous les matériaux du modèle
        materials = elementRenderer.materials;
        originalColors = new Color[materials.Length];

        // stock les couleurs originales du modèle
        for (int i = 0; i < materials.Length; i++)
        {
            originalColors[i] = materials[i].color;
        }
    }

    void OnMouseEnter()
    {
        for (int i = 0; i < materials.Length; i++)
        {
            materials[i].color = highlightColor; // change la couleur de tous les matériaux du modèloe
        }
    }

    void OnMouseExit()
    {
        for (int i = 0; i < materials.Length; i++)
        {
            materials[i].color = originalColors[i]; // remet la couleur originale du modèle
        }
    }
}