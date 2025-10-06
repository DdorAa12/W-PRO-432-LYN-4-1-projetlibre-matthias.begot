using UnityEngine;
using UnityEngine.UI;
using System;

public class PopupManager : MonoBehaviour
{
    public GameObject popUp;
    public Button yesButton;
    public Button noButton;
    private Action onConfirmAction;

    void Start()
    {
        if (popUp != null)
        {
            popUp.SetActive(false);
        }

        if (noButton != null)
        {
            noButton.onClick.AddListener(ClosePopup);
        }
    }

    public void ShowPopup(Action onConfirm)
    {
        if (popUp != null)
        {
            popUp.SetActive(true);
        }

        onConfirmAction = onConfirm;

        if (yesButton != null)
        {
            yesButton.onClick.RemoveAllListeners();
            yesButton.onClick.AddListener(() =>
            {
                onConfirmAction?.Invoke();
                ClosePopup();
            });
        }
    }

    void ClosePopup()
    {
        if (popUp != null)
        {
            popUp.SetActive(false);
        }
    }
}