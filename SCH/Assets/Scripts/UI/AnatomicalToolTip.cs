using UnityEngine;
using UnityEngine.UI;

public class AnatomicalElementInteractionWithTooltip : MonoBehaviour
{
    public GameObject tooltipUI;
    public Text tooltipText;

    public string customName;
    private bool isTooltipActive = false;

    void Start()
    {
        if (tooltipUI != null)
        {
            tooltipUI.SetActive(false);
        }
    }

    void OnMouseEnter()
    {
        if (tooltipUI != null)
        {
            tooltipUI.SetActive(true);
            
            Debug.Log("Valeur de customName : " + customName);

            tooltipText.text = !string.IsNullOrEmpty(customName) ? customName : gameObject.name;
            
            UpdateTooltipPosition();
        }
    }

    void OnMouseExit()
    {
        if (tooltipUI != null)
        {
            tooltipUI.SetActive(false);
        }
    }

    void Update()
    {
        if (isTooltipActive && tooltipUI != null)
        {
            UpdateTooltipPosition();
        }
    }

    void UpdateTooltipPosition()
    {
        if (tooltipUI != null)
        {
            Vector3 mousePosition = Input.mousePosition;
            tooltipUI.transform.position = new Vector3(mousePosition.x + 15, mousePosition.y - 15, 0);
        }
    }
}